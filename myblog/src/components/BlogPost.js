import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function getSessionUser() {
    const user = sessionStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}

export default function BlogPost() {
    const user = getSessionUser();
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch(`http://localhost:5000/api/blog/${id}`).then((res) => res.json()),
            fetch(`http://localhost:5000/api/comments/${id}`).then((res) => res.json()),
        ])
            .then(([postData, commentsData]) => {
                if (postData.title) {
                    setPost(postData);
                } else {
                    setPost(null);
                }
                if (Array.isArray(commentsData)) {
                    setComments(commentsData);
                }
            })
            .catch((err) => {
                console.error("Error fetching blog post or comments:", err);
                setPost(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    const addComment = async () => {
        if (!text.trim()) return;

        const token = sessionStorage.getItem("token");
        if (!token) return;

        try {
            const res = await fetch("http://localhost:5000/api/comments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ postId: id, content: text }),
            });

            if (res.ok) {
                const data = await res.json();
                setComments((prev) => [data.comment, ...prev]);
                setText("");
            } else {
                const errorData = await res.json();
                console.error("Error posting comment:", errorData.message);
            }
        } catch (err) {
            console.error("Server error posting comment:", err);
        }
    };

    if (loading) return <p className="container mt-4">Loading...</p>;
    if (!post) return <p className="container mt-4">Post not found.</p>;

    return (
        <div className="container mt-4">
            <h2>{post.title}</h2>
            <p>By: {post.author} | Posted: {new Date(post.createdAt).toLocaleDateString()}</p>
            <div style={{ whiteSpace: "pre-wrap" }}>{post.content}</div>
            <hr />

            <h4>Comments</h4>
            <ul className="list-group mb-3">
                {comments.map((c) => (
                    <li key={c._id} className="list-group-item">
                        <strong>{c.author}</strong>: {c.content}
                        <small className="text-muted float-end">
                            {new Date(c.createdAt).toLocaleTimeString()}
                        </small>
                    </li>
                ))}
                {comments.length === 0 && (
                    <li className="list-group-item text-muted">No comments yet.</li>
                )}
            </ul>

            <textarea
                className="form-control"
                placeholder={`Write a comment as ${user ? user.username : "Anonymous"}...`}
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button className="btn btn-primary mt-2" onClick={addComment} disabled={!text.trim() || !user}>
                Post Comment
            </button>
        </div>
    );
}