// Import client di prima

import prisma from "../libs/prismaClient.js";

async function main() {
  console.log("Seeder started");
  // Clear previous data


  // Creazione di categorie


  // Creazione di posts 


}

main()
  .catch(e => {
    console.log(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
