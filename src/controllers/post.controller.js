const Post = require("../models/Post.model");

exports.createPost = async (req, res) => {
  const { title, content, status } = req.body;

  const post = await Post.create({
    title,
    content,
    status,
    author: req.user.id
  });

  res.status(201).json(post);
};



exports.getPosts = async (req, res) => {
  let filter = { status: "published" };

  if (req.user) {
    if (req.user.role === "admin") {
      filter = {};
    } else if (req.user.role === "editor") {
      filter = {
        $or: [
          { status: "published" },
          { author: req.user.id }
        ]
      };
    }
  }

  const posts = await Post.find(filter).populate("author", "name role");
  res.json(posts);
};




exports.updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  // Ownership or Admin
  if (
    post.author.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Access denied" });
  }

  Object.assign(post, req.body);
  await post.save();

  res.json(post);
};



exports.deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (
    post.author.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Access denied" });
  }

  await post.deleteOne();
  res.status(204).send();
};
