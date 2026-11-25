// creazione de un middleware per gestire gli errori

function notFound(req, res, next) {
    res.status(404).send("Errore Server 404");
}

export default notFound;
