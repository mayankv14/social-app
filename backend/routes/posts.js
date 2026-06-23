const express = require("express");
const router = express.Router();

const postController = require("../controllers/posts");
const authMiddleware = require("../middleware/auth");

router.post("/", authMiddleware, postController.createPost);

router.get("/", postController.getPosts);

router.put("/:id", authMiddleware, postController.updatePost);

router.delete("/:id", authMiddleware, postController.deletePost);

router.put("/like/:id", authMiddleware, postController.likePost);

router.put(
    "/comment/:id",
    authMiddleware,
    postController.addComment
);

module.exports = router;