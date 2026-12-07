import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_BASE = "http://localhost:5000/api/blog";

function getToken() {
    return sessionStorage.getItem("token");
}

export default function AdminPostList() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);

        const token = getToken();
        if (!token) {
            setError("Authentication token missing. Please log in.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(API_BASE, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to fetch posts.");
            }

            const data = await response.json();
            setPosts(data);
        } catch (err) {
            setError(`Error fetching data: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (postId) => {
        if (!window.confirm(`Are you sure you want to delete post ID: ${postId}?`)) {
            return;
        }

        const token = getToken();
        if (!token) return;

        try {
            const response = await fetch(`${API_BASE}/${postId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (response.ok) {
                alert("Post deleted successfully");
                fetchPosts();
            } else {
                const errorData = await response.json();
                alert(`Deletion failed: ${errorData.message}`);
            }
        } catch (err) {
            alert(`Network error during deletion: ${err.message}`);
        }
    };

    if (loading) return <div className="container mt-5 text-center">Loading Admin Posts...</div>;
    if (error) return <div className="container mt-5 alert alert-danger">Error: {error}</div>;

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Admin Post List</h1>

            <div className="d-flex justify-content-end mb-3">
                <Link to="/admin/post/create" className="btn btn-success">
                    + Create New Post
                </Link>
            </div>

            <div className="table-responsive">
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.length > 0 ? (
                            posts.map((post) => (
                                <tr key={post._id}>
                                    <td>{post._id.substring(0, 8)}...</td>
                                    <td>{post.title}</td>
                                    <td>{post.author}</td>
                                    <td>{new Date(post.createdAt).toLocaleDateString()}</td>
                                    <td>
                                        <Link to={`/admin/post/edit/${post._id}`} className="btn btn-sm btn-primary me-2">
                                            Edit
                                        </Link>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(post._id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">No posts found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}