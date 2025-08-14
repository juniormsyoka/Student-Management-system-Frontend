import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css'
import axios from "axios";

const Login = () => {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await axios.post("https://localhost:44324/api/Auth/login", {
        username, // Ensure correct key is sent
        password,
      });
      
      const { token, role, userId } = response.data;
      console.log("Login successful! Token:", token, "Role:", role);
      
      sessionStorage.setItem("authToken", token); // Store token in session storage
      sessionStorage.setItem("userRole", role);
    //  sessionStorage.setItem("userId", userId); // Store the user's ID

         // Redirect based on role
    if (role === 'Instructor') {
      navigate("/Admin");
    } else {
      navigate("/Students");
    }
     // navigate("/dashboard"); // Redirect to protected page
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="login-container">
        <div className="Login-header">Login</div>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleLogin}>
          <input
            type="text" // Changed from email to text to match 'username'
            placeholder="Username"
            className="Username"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="Submit-button">Login</button>
        </form>
      
    </div>
  );
};

export default Login;
