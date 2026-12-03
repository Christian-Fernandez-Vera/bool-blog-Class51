import express from 'express';
import prisma from '../prisma/client.js';

const router = express.Router();
// categories

// Index
router.get('/', async (req, res) => {
    const categories = await prisma.category.findMany()

    res.json(categories);
})

export default router;