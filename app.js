import express from "express";
import cors from "cors";
import postsRouter from "./routes/postsRouter.js";
import categoriesRouter from "./routes/categoriesRouter.js";
import notFound from "./middlewares/notFound.js";
import errorsHandler from "./middlewares/errorsHandler.js";

//setup
const app = express();
const port = process.env.APP_PORT || 3000;

// Middleware di setup
app.use(
  cors({
    origin: "http://localhost:5173", // NO SLASH(/) FINALE
  }),
);

app.use(express.static('public')); //serve le immagini statiche

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Our Blog API Homepage");
});

// Routes
app.use("/posts", postsRouter);

app.use("/categories", categoriesRouter);

// Middleware for 404 e 500
app.use(errorsHandler);
app.use(notFound);

// Start the server
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
