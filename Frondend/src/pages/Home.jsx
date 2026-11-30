import { Link } from "react-router-dom";
import "../style/Home.css";

export const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="home-page">
      <div className="home-card">
        <h1>Welcome to the Library</h1>
        <p>
          Browse available books and manage the library collection.
        </p>

        <div className="home-actions">
          {!user ? (
            <>
              <Link to="/login" className="home-btn">
                Login
              </Link>
              <Link to="/signup" className="home-btn secondary">
                Student Sign up
              </Link>
            </>
          ) : (
            <Link
              to={user.role === "admin" ? "/admin/books" : "/students/books"}
              className="home-btn"
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};