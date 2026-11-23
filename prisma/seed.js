// Import client di prima

import prisma from "../libs/prismaClient.js";

async function main() {
  console.log("Logica seeder");
}

main()
  .catch(e => {
    console.log(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
