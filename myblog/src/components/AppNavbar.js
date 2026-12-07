import { Link, useNavigate } from "react-router-dom";

export default function AppNavbar({ currentUser, setCurrentUser }) {
    const navigate = useNavigate();

    const logout = () => {
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");
        setCurrentUser(null);
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to={currentUser ? "/home" : "/login"}>
                    My Blog
                </Link>

                <div className="navbar-nav ms-auto flex-row flex-wrap gap-3 align-items-center">
                    {currentUser ? (
                        <>
                            <Link className="nav-link" to="/home">Home</Link>
                            <Link className="nav-link" to="/about">About</Link>
                            <Link className="nav-link" to="/services">Services</Link>
                            <Link className="nav-link" to="/contact">Contact</Link>
                            <Link className="nav-link" to="/user-dashboard">My Dashboard</Link>
                            {currentUser.role === "admin" && (
                                <>
                                    <Link className="nav-link" to="/dashboard">Admin</Link>
                                    <Link className="nav-link" to="/admin/posts/list">Manage Posts</Link>
                                </>
                            )}
                            <button className="btn btn-outline-light btn-sm" onClick={logout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link className="nav-link" to="/login">Login</Link>
                            <Link className="nav-link" to="/register">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}