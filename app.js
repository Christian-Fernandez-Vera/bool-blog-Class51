import express from "express";
import postsRouter from "./routes/postsRouter.js";


//setup
const app = express();
const port = process.env.APP_PORT || 3000;

// Middleware di setup
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Our Blog API Homepage");
});

app.use('/posts', postsRouter);
// Start the server

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
