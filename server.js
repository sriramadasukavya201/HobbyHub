import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const adapter = new JSONFile("db.json");

const db = new Low(adapter, {
  users: [],
  posts: [],
  comments: []
});

await db.read();

app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const exists = db.data.users.find(
    user => user.username === username
  );

  if (exists) {
    return res.status(400).json({
      msg: "User already exists"
    });
  }

  db.data.users.push({
    id: Date.now(),
    username,
    password,
    bio: "Coding Enthusiast"
  });

  await db.write();

  res.json({
    msg: "Registration successful"
  });
});

app.post("/login", (req, res) => {

  const { username, password } = req.body;

  const user = db.data.users.find(
    u =>
      u.username === username &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({
      msg: "Invalid credentials"
    });
  }

  res.json(user);
});

app.post("/posts", async (req, res) => {

  const post = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
    category: req.body.category,
    author: req.body.author,
    likes: 0
  };

  db.data.posts.push(post);

  await db.write();

  res.json(post);
});

app.get("/posts", (req, res) => {
  res.json(db.data.posts);
});

app.post("/like/:id", async (req, res) => {

  const post = db.data.posts.find(
    p => p.id == req.params.id
  );

  if (post) {
    post.likes++;
    await db.write();
  }

  res.json(post);
});

app.post("/comment", async (req, res) => {

  db.data.comments.push({
    id: Date.now(),
    postId: req.body.postId,
    text: req.body.text
  });

  await db.write();

  res.json({
    msg: "Comment added"
  });
});

app.get("/comments/:postId", (req, res) => {

  const comments =
    db.data.comments.filter(
      c => c.postId == req.params.postId
    );

  res.json(comments);
});

app.listen(3000, () =>
  console.log(
    "Server running at http://localhost:3000"
  )
);