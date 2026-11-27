import express from "express";
import prisma from "../libs/prismaClient.js";

//inizializzo il router
const router = express.Router();
// BASE path / posts

// Utilities
const sendError = (res, status, message) =>
  res.status(status).json({
    error: message,
  });

const isStringValid = (value) =>
  typeof value === "string" && value.trim() !== "";
/**
 * C create
 * R read
 * U update
 * D delete / destroy
 */

// INDEX - lista dei posts (read)
router.get("/", async (req, res) => {
  const limit = req.query.limit;
  // console.log(lorem);
  // SELECT * from post where list
  const posts = await prisma.post.findMany({
    select: {
      id: true,
      title: true,
      isPublic: true,
    },
    where: {
      isPublic: true,
    },
    take: limit ? Number(limit) : undefined,
  });
  res.json(posts);
});
// SHOW - Dettaglio di una specifica ricorsa (Read)
router.get("/:id", async (req, res) => {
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
});
// STORE - Creazione di un nuevo elemnto (Create)
router.post("/", async (req, res) => {
  const { title, content, isPublic, categoryId } = req.body;
  // console.log(body);

  //Validazione campi obbligatori
  if (!isStringValid(title) || !isStringValid(content)) {
    return sendError(res, 400, "Campi obbligatori mancanti");
  }

  //Validazione id categoria
  const category = await prisma.category.findUnique({
    where: {
      id: categoryId,
    },
  });
  if (!category) {
    return sendError(res, 400, "Category is not valid ");
  }

  const newPost = await prisma.post.create({
    data: {
      title,
      content,
      isPublic,
      categoryId,
    },
  });

  res.status(201).json(newPost);
});
// UPDATE - Aggiornamento di una risorsa (Update)
router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);

  // Validazione ID
  const { title, content, isPublic, categoryId } = req.body;

  //Validazione esistenza post

  // Validazione di categoryID
  
  if (categoryId !== undefined) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId
      },
    });
    if(!category) {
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
      isPublic,
      categoryId,
    },
  });

  res.json(updatedPost);
});
// DESTROY - Eliminazione definitiva di una risorsa (Delete)
router.delete("/:id", async (req, res) => {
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

  res.sendStatus(204);
});

export default router;
