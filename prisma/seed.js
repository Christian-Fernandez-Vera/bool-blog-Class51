// Import client di prima

import { faker } from "@faker-js/faker";
import prisma from "../libs/prismaClient.js";

async function main() {
  console.log("Seeder started");
  // Clear previous data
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
  console.log(categories);

  // Creazione di posts
  const post = [];
  for (let index = 0; index < 10; index++) {
    post.push({
      title: faker.lorem.sentence({ min: 3, max: 10 }),
      content: faker.lorem.paragraph({ min: 1, max: 8 }),
      isPublic: faker.datatype.boolean(),
      caegoryId: faker.helpers.arrayElement(categories)
    });
  }

}

main()
  .catch((e) => {
    console.log(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
