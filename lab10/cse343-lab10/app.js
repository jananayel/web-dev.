const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Post = require("./post");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Lab 10 API is running");
});

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

app.use("/api/posts", (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database not connected" });
    }
    next();
});

app.param("id", (req, res, next, id) => {
    if (!mongoose.isValidObjectId(id)) {
        return res.status(404).json({ error: "Post not found" });
    }
    next();
});

app.get("/api/posts", async (req, res) => {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
});

app.post("/api/posts", async (req, res) => {
    const { title, content } = req.body || {};
    if (!title || !content) {
        return res.status(400).json({ error: "title and content are required" });
    }
    const post = await Post.create({ title: String(title), content: String(content) });
    res.status(201).json(post);
});

app.delete("/api/posts/:id", async (req, res) => {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
        return res.status(404).json({ error: "Post not found" });
    }
    res.json({ message: "Post deleted" });
});

module.exports = app;
