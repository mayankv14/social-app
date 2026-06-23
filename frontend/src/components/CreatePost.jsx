
import { useState } from "react";
import axios from "axios";
import "./CreatePost.css";

function CreatePost() {
    const [content, setContent] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            // console.log("TOKEN:", token);

            const res = await axios.post(
                "http://localhost:5000/api/posts",
                { content },
                {
                    headers: {
                        Authorization: token,
                    },
                }
            );
    
            setContent("");

            window.location.reload();
            
        } catch (err) {
            console.log(err);
        }
    };

    return (
    <div className="create-post-card">
        <h3>Create Post</h3>

        <form onSubmit={handleSubmit}>
            <textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            ></textarea>

            <button type="submit">
                Post
            </button>
        </form>
    </div>
);
}

export default CreatePost;