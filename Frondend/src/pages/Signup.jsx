import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../style/Signup.css";

export const Signup = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirm_password: "",
    isAdmin: false,
    adminCode: "",
  });

  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const res = await axios.post("http://localhost:3005/api/v1/user/create", data);
      alert(res.data.message || "Account created!");
      navigate("/login");
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Sign up</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" autoComplete="off" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" autoComplete="off" onChange={handleChange} required />
          <input type="text" name="mobile" placeholder="Mobile" autoComplete="off" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" autoComplete="off" onChange={handleChange} required />
          <input type="password" name="confirm_password" placeholder="Confirm Password" autoComplete="off" onChange={handleChange} required />

          {/* <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", cursor: "pointer" }}>
            <input
              type="checkbox"
              name="isAdmin"
              checked={data.isAdmin}
              onChange={handleChange}
            />
            Sign up as Admin
          </label>

          {data.isAdmin && (
            <input
              type="password"
              name="adminCode"
              placeholder="Enter Admin Passcode"
              autoComplete="off"
              onChange={handleChange}
              required
            />
          )} */}

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};