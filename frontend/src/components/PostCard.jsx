 import axios from "axios";
import { useState } from "react";
import "./PostCard.css";

function PostCard({ post }) {

    const [comment, setComment] = useState("");

    const handleDelete = async () => {
        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5000/api/posts/${post._id}`,
                {
                    headers: {
                        Authorization: token,
                    },
                }
            );

            window.location.reload();
        } catch (err) {
             console.log(err);
        }
    };

    //edot post
    const handleEdit = async () => {
    const newContent = prompt(
        "Edit your post:",
        post.content
    );

    if (!newContent) return;

    try {
        const token = localStorage.getItem("token");

        await axios.put(
            `http://localhost:5000/api/posts/${post._id}`,
            {
                content: newContent,
            },
            {
                headers: {
                    Authorization: token,
                },
            }
        );

       

        window.location.reload();
    } catch (err) {
       console.log(err);
    }
};

const currentUserId = localStorage.getItem("userId");

const hasLiked = post.likes?.includes(currentUserId);

const handleLike = async () => {
    try {
        const token = localStorage.getItem("token");

        await axios.put(
            `http://localhost:5000/api/posts/like/${post._id}`,
            {},
            {
                headers: {
                    Authorization: token,
                },
            }
        );

        window.location.reload();
    } catch (err) {
       console.log(err);
    }
};

const handleComment = async () => {
    try {
        const token = localStorage.getItem("token");

        await axios.put(
            `http://localhost:5000/api/posts/comment/${post._id}`,
            {
                text: comment,
            },
            {
                headers: {
                    Authorization: token,
                },
            }
        );

        window.location.reload();
    } catch (err) {
         console.log(err);
    }
};

    return (
        <div className="post-card">
           
           <div className="post-header">
    <div className="avatar">
        {post.user?.username?.charAt(0).toUpperCase()}
    </div>

    <div>
        <h4 className="post-user">
            {post.user?.username}
        </h4>

        <p className="post-time">
        {new Date(post.createdAt).toLocaleString()}
        </p>
    </div>
</div>

            <p className="post-content">
                {post.content}
            </p>

             <div className="post-stats">
                ❤️ {post.likes?.length || 0} Likes • 💬 {post.comments?.length || 0} Comments
            </div>

        <div className="post-actions">

             <button onClick={handleLike}>
                {hasLiked ? "Unlike" : "Like"}
            </button>

            <input
                type="text"
                placeholder="Write a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
            />

            <button onClick={handleComment}>
                Comment
            </button>
        </div>

             <div className="post-comments">
    <h5>Comments</h5>

     {post.comments?.map((comment, index) => (
    <div
        key={index}
        className="comment-item"
    >
        <strong>
            {comment.user?.username}
        </strong>

        <p>{comment.text}</p>
    </div>
))}
</div>

             {currentUserId === post.user?._id && (
    <div className="owner-actions">
        <button onClick={handleDelete}>
            Delete
        </button>

        <button onClick={handleEdit}>
            Edit
        </button>
    </div>
)}

            <hr />
        </div>
    );
}

export default PostCard;