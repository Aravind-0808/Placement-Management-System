const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Post = require("../Model/PostModel");
const User = require("../Model/UserModel");

const router = express.Router();

// ensure uploads directory exists
const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Create Post
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { heading, description, postType, referenceId, userId, image: bodyImage, postedBy, postedById } = req.body;

    // allow minimal posts; prefer uploaded file, fall back to image path from body
    const image = req.file ? "/uploads/" + req.file.filename : (bodyImage || undefined);

    let authorName = postedBy || userId;
    let authorId = postedById;

    // If we got a postedById but no postedBy, resolve name from Users collection
    if (!authorName && authorId) {
      try {
        const user = await User.findById(authorId).select("name");
        if (user) authorName = user.name;
      } catch (_) {}
    }

    const newPost = await Post.create({
      heading,
      description,
      image,
      postType: postType || "general",
      referenceId,
      postedBy: authorName,
      postedById: authorId,
    });

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: "Error creating post" });
  }
});

// Get all posts (optional filter by postType, referenceId)
router.get("/", async (req, res) => {
  try {
    const { postType, referenceId } = req.query;
    const filter = {};
    if (postType) filter.postType = postType;
    if (referenceId) filter.referenceId = referenceId;
    const posts = await Post.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Error fetching posts" });
  }
});

// Get single post
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Error fetching post" });
  }
});

// Update post
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { heading, description } = req.body;
    let update = { heading, description };
    if (req.file) update.image = "/uploads/" + req.file.filename;

    const updated = await Post.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ error: "Post not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Error updating post" });
  }
});

// Delete post
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Post not found" });

    if (deleted.image && deleted.image.startsWith("/uploads/")) {
      const filePath = path.join(uploadsDir, path.basename(deleted.image));
      fs.unlink(filePath, (err) => {});
    }

    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting post" });
  }
});

// Like/Unlike a post - body: { userId }
router.post("/:id/like", async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: "userId required" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const idx = post.likes.indexOf(userId);
    if (idx === -1) {
      post.likes.push(userId);
    } else {
      post.likes.splice(idx, 1);
    }

    await post.save();
    res.json({ likes: post.likes.length, likedByUser: post.likes.includes(userId) });
  } catch (err) {
    res.status(500).json({ error: "Error updating like" });
  }
});

// Comment on a post - body: { userId, text }
router.post("/:id/comment", async (req, res) => {
  try {
    const { userId, text } = req.body;
    if (!userId || !text) return res.status(400).json({ error: "userId and text required" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    post.comments.push({ userId, text });
    await post.save();
    res.json(post.comments);
  } catch (err) {
    res.status(500).json({ error: "Error adding comment" });
  }
});

// Share a post - increments share count
router.post("/:id/share", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    post.shares = (post.shares || 0) + 1;
    await post.save();
    res.json({ shares: post.shares });
  } catch (err) {
    res.status(500).json({ error: "Error sharing post" });
  }
});

module.exports = router;
