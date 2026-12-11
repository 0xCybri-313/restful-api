import { v4 as uuid4 } from "uuid";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import methodOverride from "method-override";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: uuid4(),
    username: "John Doe",
    title: "My First Post",
    content: "This is the content of my first post.",
  },
  {
    id: uuid4(),
    username: "Jane Smith",
    title: "Hello World",
    content: "This is a sample post for the Hello World application.",
  },
  {
    id: uuid4(),
    username: "Alice Johnson",
    title: "Exploring Node.js",
    content:
      "Node.js is a powerful JavaScript runtime for building server-side applications.",
  },
];

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  const { username, title, content } = req.body;
  const newPost = {
    id: uuid4(),
    username,
    title,
    content,
  };
  posts.push(newPost);
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  const { id } = req.params;

  const post = posts.find((post) => post.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("post.ejs", { post });
});

app.get("/posts/:id/edit", (req, res) => {
  const { id } = req.params;

  const post = posts.find((post) => post.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("edit.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
  const { id } = req.params;
  const newContent = req.body.content;

  const post = posts.find((post) => post.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  post.content = newContent;

  res.redirect("/posts");
});

app.delete("/posts/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter((post) => post.id !== id);
  res.redirect("/posts");
});
