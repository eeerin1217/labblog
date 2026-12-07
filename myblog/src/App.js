import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import AppNavbar from "./components/AppNavbar.js";
import Login from "./components/Login.js";
import Register from "./components/Register.js";
import About from "./components/About.js";
import Services from "./components/Services.js";
import Contact from "./components/Contact.js";
import HomePage from "./components/HomePage.js";
import Dashboard from "./components/Dashboard.js";
import SinglePostView from "./components/SinglePostView.js";

import AdminDashboard from "./pages/admin/AdminDashboard.js";
import AdminPostList from "./pages/admin/AdminPostList.js";
import CreatePostPage from "./pages/admin/CreatePostPage.js";
import AdminPostEdit from "./pages/admin/AdminPostEdit.js";

const UserWrapper = ({ currentUser, children }) => {
    if (!currentUser) return <Navigate to="/login" replace />;
    return children;
};

const AdminWrapper = ({ currentUser, children }) => {
    if (!currentUser) return <Navigate to="/login" replace />;
    if (currentUser.role !== "admin") {
        return <h1 className="container mt-5 text-danger">403 Forbidden: Admin Access Required</h1>;
    }
    return children;
};

export default function App() {
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        const user = sessionStorage.getItem("user");
        if (user) setCurrentUser(JSON.parse(user));
    }, []);

    return (
        <Router>
            <AppNavbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
            <Routes>
                <Route
                    path="/"
                    element={currentUser ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />}
                />
                <Route path="/login" element={<Login setCurrentUser={setCurrentUser} />} />
                <Route path="/register" element={<Register />} />

                <Route path="/home" element={<UserWrapper currentUser={currentUser}><HomePage /></UserWrapper>} />
                <Route
                    path="/posts/:id"
                    element={
                        <UserWrapper currentUser={currentUser}>
                            <SinglePostView currentUser={currentUser} />
                        </UserWrapper>
                    }
                />
                <Route path="/about" element={<UserWrapper currentUser={currentUser}><About /></UserWrapper>} />
                <Route path="/services" element={<UserWrapper currentUser={currentUser}><Services /></UserWrapper>} />
                <Route path="/contact" element={<UserWrapper currentUser={currentUser}><Contact /></UserWrapper>} />
                <Route path="/user-dashboard" element={<UserWrapper currentUser={currentUser}><Dashboard /></UserWrapper>} />

                <Route path="/dashboard" element={<AdminWrapper currentUser={currentUser}><AdminDashboard /></AdminWrapper>} />
                <Route path="/admin/posts/list" element={<AdminWrapper currentUser={currentUser}><AdminPostList /></AdminWrapper>} />
                <Route path="/admin/post/create" element={<AdminWrapper currentUser={currentUser}><CreatePostPage /></AdminWrapper>} />
                <Route path="/admin/post/edit/:id" element={<AdminWrapper currentUser={currentUser}><AdminPostEdit /></AdminWrapper>} />

                <Route path="*" element={<h1 className="container mt-5">404 Page Not Found</h1>} />
            </Routes>
        </Router>
    );
}