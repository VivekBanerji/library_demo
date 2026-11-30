import { useNavigate } from "react-router-dom";
import "../style/Signup.css";
import { useState } from "react";
import axios from "axios";

export const Login = () => {

    const [data, setData] = useState({ email: "", password: "", });

    const handleChange = (event) => {
        setData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const navigate = useNavigate()
    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const res = await axios.post("http://localhost:3005/api/v1/user/login", data);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            //  Navigate based on role
            if (res.data.user.role === "admin") {
                navigate("/admin/books");
            } else {
                navigate("/students/books");
            }
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed");
        }
    };


    return (
        <div className="signup-page">
            <div className="signup-card">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    <input type="email" name="email" placeholder="Email" autoComplete="off" onChange={handleChange} />
                    <input type="password" name="password" placeholder="Password" autoComplete="off" onChange={handleChange} />
                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
}
