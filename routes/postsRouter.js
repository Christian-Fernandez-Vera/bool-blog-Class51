import express from "express";

//inizializzo il router
const router = express.Router();
// BASE path / posts

/**
 * C create
 * R read
 * U update
 * D delete / destroy
 */

// INDEX - lista dei posts (read)
router.get("/", (req, res) => {
  res.send("Lista di tutti i post");
});
// SHOW - Dettaglio di una specifica ricorsa (Read)
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  res.send(`Detaglio del post con ID: ${id}`);
});
// STORE - Creazione di un nuevo elemnto (Create)
router.get("/", (req, res) => {
  const body = req.body;
  console.log(body);
  res.send("Creazione di un nuovo post");
});
// UPDATE - Aggiornamento di una risorsa (Update)
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  res.send(`Aggiornamento del post con ID: ${id}`);
});
// DESTROY - Eliminazione definitiva di una risorsa (Delete)
router.get("/", (req, res) => {
  res.send("Lista di tutti i post");
});
// DESTROY - Eliminazione logica di una risorsa (Soft Delete)
router.get("/", (req, res) => {
  res.send("Lista di tutti i post");
});

export default router;
