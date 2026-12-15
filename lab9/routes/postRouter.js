const express = require("express");
const mongoose = require("mongoose");
const Posts = require("../models/Post");

const router = express.Router();

// Router-level middleware
router.use((req, res, next) => {
  console.log(`[Posts Router] ${req.method} /posts${req.url}`);
  next();
});

// Helper to validate MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// CREATE a new post - POST /posts
router.post("/", async (req, res) => {
  try {
    const { name, content } = req.body;
    if (!name || !content) {
      return res.status(400).json({ message: "Name and content are required" });
    }

    const newPost = await Posts.create({ name, content });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: "Failed to create post", error: error.message });
  }
});

// READ all posts - GET /posts
router.get("/", async (req, res) => {
  try {
    const allPosts = await Posts.find().sort({ createdAt: -1 });
    res.json(allPosts);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch posts", error: error.message });
  }
});

// READ a single post by ID - GET /posts/:id
router.get("/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch post", error: error.message });
  }
});

// UPDATE a post by ID - PUT /posts/:id
router.put("/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const { name, content } = req.body;
    const updatedPost = await Posts.findByIdAndUpdate(
      req.params.id,
      { $set: { name, content } },
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: "Failed to update post", error: error.message });
  }
});

// DELETE a post by ID - DELETE /posts/:id
router.delete("/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const deletedPost = await Posts.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete post", error: error.message });
  }
});

// CREATE a comment on a post - POST /posts/:id/comments
router.post("/:id/comments", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const { comment } = req.body;
    if (!comment) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({ comment });
    await post.save();

    const addedComment = post.comments[post.comments.length - 1];
    res.status(201).json(addedComment);
  } catch (error) {
    res.status(500).json({ message: "Failed to add comment", error: error.message });
  }
});

// READ all comments for a post - GET /posts/:id/comments
router.get("/:id/comments", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post.comments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch comments", error: error.message });
  }
});

module.exports = router;
