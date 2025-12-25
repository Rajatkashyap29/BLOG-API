const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const postController = require("../controllers/post.controller");

// Public (published only)
router.get("/", postController.getPosts);

// Create post
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin", "editor"]),
  postController.createPost
);

// Update post
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin", "editor"]),
  postController.updatePost
);

// Delete post
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["admin", "editor"]),
  postController.deletePost
);

module.exports = router;
