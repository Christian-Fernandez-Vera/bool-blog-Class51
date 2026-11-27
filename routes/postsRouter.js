import express from "express";
import prisma from "../libs/prismaClient.js";
import { destroy, index, show, store, update } from "../controllers/postController.js";

//inizializzo il router
const router = express.Router();
// BASE path / posts

// Utilities

/**
 * C create
 * R read
 * U update
 * D delete / destroy
 */

// INDEX - lista dei posts (read)
router.get("/", index);
// SHOW - Dettaglio di una specifica ricorsa (Read)
router.get("/:id", show);
// STORE - Creazione di un nuevo elemnto (Create)
router.post("/", store);
// UPDATE - Aggiornamento di una risorsa (Update)
router.patch("/:id", update)
// DESTROY - Eliminazione definitiva di una risorsa (Delete)
router.delete("/:id", destroy);

export default router;
