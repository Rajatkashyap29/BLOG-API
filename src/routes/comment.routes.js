const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const commentController = require("../controllers/comment.controller");

// Add comment (authenticated)
router.post(
  "/:postId",
  authMiddleware,
  commentController.addComment
);

// Get comments (public)
router.get(
  "/:postId",
  commentController.getComments
);

module.exports = router;
