import express from 'express';
import prisma from '../libs/prismaClient.js';

const router = express.Router();
// categories

// Index
router.get('/', async (req, res) => {
  // SELECT id,
    const categories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
      },
    });

    res.json(categories);
});

export default router;