 import { useNavigate } from "react-router-dom";
 import { useEffect, useState } from "react";
 import axios from "axios";
 import PostCard from "../components/PostCard";
 import Navbar from "../components/Navbar";
 import "./Home.css";
 
 import CreatePost from "../components/CreatePost";

 function Home() {

    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

    if (!token) {
        navigate("/login");
        return;
    }

    fetchPosts();

}, []);
    const fetchPosts = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/posts"
            );

            setPosts(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        window.location.href = "/login";
    };

    return (
        <div className="home-container">
            <Navbar />

            <h1 className="home-title">
                 Home Page
            </h1>

            <CreatePost />

            <h2 className="home-title">
                Posts
            </h2>

            {posts.map((post) => (
                <PostCard 
                   key={post._id}
                   post={post}
                />
            ))}
        </div>
    );
}

export default Home;