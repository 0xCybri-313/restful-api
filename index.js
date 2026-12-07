const { log } = require("console");
const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("views engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: 1,
    username: "John Doe",
    title: "My First Post",
    content: "This is the content of my first post.",
  },
  {
    id: 2,
    username: "Jane Smith",
    title: "Hello World",
    content: "This is a sample post for the Hello World application.",
  },
  {
    id: 3,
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
  const newPost = { username, title, content };
  posts.push(newPost);
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((post) => post.id === parseInt(id));
  console.log(post);
  res.render("post.ejs", { post });
});
