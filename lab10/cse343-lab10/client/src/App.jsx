import { useEffect, useState } from "react";
import { getPosts, addPost, deletePost } from "./api";

export default function App() {
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    async function load() {
        try {
            setPosts(await getPosts());
            setError("");
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            await addPost({ title, content });
            setTitle("");
            setContent("");
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDelete(id) {
        try {
            await deletePost(id);
            load();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <main>
            <h1>Posts</h1>
            <form onSubmit={handleSubmit}>
                <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} required />
                <button>Add post</button>
            </form>
            {error && <p className="error">{error}</p>}
            {posts.map((post) => (
                <article key={post._id}>
                    <h2>{post.title}</h2>
                    <p>{post.content}</p>
                    <button onClick={() => handleDelete(post._id)}>Delete</button>
                </article>
            ))}
        </main>
    );
}
