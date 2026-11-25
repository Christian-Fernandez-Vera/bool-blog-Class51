// creazione de un middleware per gestire gli errori

function notFound(req, res, next) {
    res.status(404).json(
      {error: 'API endpoint non trovato'

      });
}

export default notFound;
