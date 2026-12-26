import prisma from "../libs/prismaClient.js";
import fs from "fs/promises";
import path from "path";

const sendError = (res, status, message) =>
  res.status(status).json({
    error: message,
    status,
  });

const isStringValid = (value) =>
  typeof value === "string" && value.trim() !== "";

export async function index(req, res) {
  const limit = req.query.limit;
  // console.log(lorem);
  // SELECT * from post where list
  const posts = await prisma.post.findMany({
    select: {
      id: true,
      title: true,
      isPublic: true,
      image: true,
    },
    where: {
      isPublic: true,
    },
    take: limit ? Number(limit) : undefined,
    orderBy: {
      id: "desc",
    },
  });
  res.json(posts);
}
export async function show(req, res) {
  const id = Number(req.params.id);
  // Validazione formato numerico intero
  if (!Number.isInteger(id)) {
    // NaN, '', 1.5
    // return res.status(400).json({
    //   error: "Invalid post id",
    // });
    return sendError(res, 400, "Invalid post id");
  }

  const post = await prisma.post.findUnique({
    where: {
      id,
    },
    include: {
      category: true,
    },
    omit: {
      categoryId: true,
    },
  });

  //Validazione esistenza post
  if (!post) {
    // return res.status(404).json({
    //   error: "Post not found",
    // });
    return sendError(res, 404, "Post not found");
  }

  res.json(post);
}
export async function store(req, res) {
  const { title, content, isPublic, categoryId } = req.body;
  // console.log(body);

  const image = req.file ? `uploads/${req.file.filename}` : null;

  //Validazione campi obbligatori
  if (!isStringValid(title) || !isStringValid(content)) {
    return sendError(res, 400, "Campi obbligatori mancanti");
  }

  //Validazione id categoria
  const category = await prisma.category.findUnique({
    where: {
      id: Number(categoryId),
    },
  });
  if (!category) {
    return sendError(res, 400, "Category is not valid ");
  }

  const newPost = await prisma.post.create({
    data: {
      title,
      content,
      isPublic: isPublic === "true",
      categoryId: Number(categoryId),
      image,
    },
  });

  res.status(201).json(newPost);
}
export async function update(req, res) {
  const id = Number(req.params.id);

  // Validazione ID
  const { title, content, isPublic, categoryId } = req.body;

  const image = req.file ? `{upload/${req.file.filename}}` : undefined;

  //Validazione esistenza post

  // Validazione di categoryID

  if (categoryId !== undefined) {
    const category = await prisma.category.findUnique({
      where: {
        id: Number(categoryId),
      },
    });
    if (!category) {
      return sendError(res, 400, "Invalid category ID");
    }
  }

  const updatedPost = await prisma.post.update({
    where: {
      id,
    },
    data: {
      title,
      content,
      isPublic: isPublic ? isPublic === "true" : undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      image,
    },
  });

  res.json(updatedPost);
}
export async function destroy(req, res) {
  const id = Number(req.params.id);

  //Validazione
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Invalid post id");
  }
  const post = await prisma.post.findUnique({
    where: {
      id,
    },
  });
  if (!post) {
    return sendError(res, 404, "Post not found");
  }

  await prisma.post.delete({
    where: {
      id,
    },
  });

  // Rimozione della immagine allegata (image)
  if (post.image) {
    await fs.unlink(path.join(process.cwd(), "public", post.image));
  }

  res.sendStatus(204);
}
