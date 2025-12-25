const Comment = require("../models/Comment.model");
const Post = require("../models/Post.model");

exports.addComment = async (req, res) => {
  const post = await Post.findById(req.params.postId);

  if (!post || post.status !== "published") {
    return res
      .status(404)
      .json({ message: "Post not found or not published" });
  }

  const comment = await Comment.create({
    post: post._id,
    user: req.user.id,
    text: req.body.text
  });

  res.status(201).json(comment);
};


exports.getComments = async (req, res) => {
  const comments = await Comment.find({
    post: req.params.postId
  }).populate("user", "name role");

  res.json(comments);
};
