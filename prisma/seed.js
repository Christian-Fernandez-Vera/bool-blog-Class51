// Import client di prima

import { faker } from "@faker-js/faker";
import prisma from "../libs/prismaClient.js";

async function main() {
  console.log("Seeder started");
  // Clear previous data
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();

  // Creazione di categorie (5) univoche
  // const categoriesNames = faker.commerce.department
  const categoriesNames = faker.helpers
    .uniqueArray(faker.commerce.department, 5)
    .map((name) => ({
      name,
    }));

  // console.log(categoriesNames);

  await prisma.category.createMany({
    data: categoriesNames,
  });

  const categories = await prisma.category.findMany();
  // console.log(categories);

  // Creazione di posts
  const posts = [];
  for (let index = 0; index < 10; index++) {
    posts.push({
      title: faker.lorem.sentence({ min: 3, max: 5 }),
      content: faker.lorem.paragraph({ min: 3, max: 8 }),
      isPublic: faker.datatype.boolean(),
      categoryId: faker.helpers.arrayElement(categories).id,
    });
  }

  // INSERT
  await prisma.post.createMany({
    data: posts,
  });
}

main()
  .catch((e) => {
    console.log(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
