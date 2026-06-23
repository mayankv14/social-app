const Post = require("../models/Post");

module.exports.createPost = async (req , res) => {
    try {
        const post = new Post({
            content: req.body.content,
            user: req.user.id,
        });

        await post.save();

        res.status(201).json(post);
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
};

module.exports.getPosts = async (req,res) => {
    try{
        const posts = await Post.find()
        .populate("user", "username email")
        .populate("comments.user", "username");

        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
};

module.exports.updatePost = async (req,res) => {
    try{
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            {
                content: req.body.content,
            },
            {new: true}
        );

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
};

module.exports.deletePost = async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Post deleted successfully",
        });
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
};

module.exports.likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        const userId = req.user.id;

        if (post.likes.includes(userId)) {
            post.likes = post.likes.filter(
                (id) => id.toString() !== userId
            );
        } else {
            post.likes.push(userId);
        }

        await post.save();

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
};

module.exports.addComment = async (req, res) => {
    try {
        const post = await Post.findById(
            req.params.id
        );

        post.comments.push({
            user: req.user.id,
            text: req.body.text,
        });

        await post.save();

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
};