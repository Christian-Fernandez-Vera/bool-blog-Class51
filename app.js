import express from "express";
import postsRouter from "./routes/postsRouter.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

//setup
const app = express();
const port = process.env.APP_PORT || 3000;

// Middleware di setup
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Our Blog API Homepage");
});

// Middleware for 404 e 500
app.use(notFound);
app.use(errorsHandler);

app.use("/posts", postsRouter);
// Start the server

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
