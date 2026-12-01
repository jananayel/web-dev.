const express = require("express");
const app = express();
app.use(express.json());
 
const posts = [];
let nextId = 1;

app.post("/posts", (req, res) => {
    const post = {
        id: nextId,
        name: req.body["name"],
        content: req.body["content"],
        comments: []
    };
    nextId++;
    posts.push(post);
    res.status(201);
    res.json(post);
});

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (!post) {
        res.status(404);
        return res.send("Post not found");
    }
    res.json(post);
});

app.put("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (!post) {
        res.status(404);
        return res.send("Post not found");
    }
    post.name = req.body["name"];
    post.content = req.body["content"];
    res.json(post);
});

app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex(p => p.id == req.params.id);
    if (index == -1) {
        res.status(404);
        return res.send("Post not found");
    }
    posts.splice(index, 1);
    res.send("Post deleted");
});

app.post("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (!post) {
        res.status(404);
        return res.send("Post not found");
    }
    const comment = {
        comment: req.body["comment"]
    };
    post.comments.push(comment);
    res.status(201);
    res.json(comment);
});

app.get("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (!post) {
        res.status(404);
        return res.send("Post not found");
    }
    res.json(post.comments);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});