import { Link, useNavigate } from "react-router-dom";
import "../style/Navbar.css";

export const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                Library App
            </Link>

            <div className="navbar-links">


                {!user ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Sign up</Link>
                    </>
                ) : (
                    <>
                    
                        <span>Hi, {user.name}</span>
                        <button className="navbar-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};