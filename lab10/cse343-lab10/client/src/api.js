const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function send(path, options) {
    const res = await fetch(`${API}${path}`, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export const getPosts = () => send("/api/posts");

export const addPost = (post) =>
    send("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(post)
    });

export const deletePost = (id) => send(`/api/posts/${id}`, { method: "DELETE" });
