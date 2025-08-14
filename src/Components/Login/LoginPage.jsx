import React, { useState } from 'react';
import axios from "axios";
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"
import { FaUser, FaLock, FaEye, FaEyeSlash, FaSignInAlt } from 'react-icons/fa';
import { RiShieldKeyholeFill } from 'react-icons/ri';
import './LoginPage.css';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null); // Initialize error state
  const navigate = useNavigate();
 

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    console.log("Attempting login with username:", username);
    try {
      const response = await axios.post("https://localhost:44324/api/Auth/login", 
      {
        username, // Ensure correct key is sent   https://localhost:44324/api/Auth/login
        password,
      });
      
      const { token, role } = response.data;
       console.log("Login successful! Token:", token, "Role:", role);

       toast.success("Welcome back @" + username);

      sessionStorage.setItem("authToken", token); // Store token in session storage
      sessionStorage.setItem("userRole", role);
     // Redirect based on role
      if (role === 'Instructor') {
        navigate("/Admin");
      } else {
        navigate("/Students");
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("Invalid credentials. Please try again.");
      toast.error("Invalid credentials. Please try again.")
    }
  };

  return (
    <motion.div 
      className="login-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="login-card"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.div 
          className="login-header"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <RiShieldKeyholeFill className="login-icon" />
          <h1>Welcome Back</h1>
          <p>Please enter your credentials to access your account</p>
        </motion.div>

        <form onSubmit={handleLogin}>
          <motion.div 
            className="input-group"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <FaUser className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Username or Email"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
              /*onChange={handleChange} */
              required
            />
            <div className="input-underline"></div>
          </motion.div>

          <motion.div 
            className="input-group"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            <div className="input-underline"></div>
          </motion.div>

          <motion.div
            className="forgot-password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <a href="/reset-password">Forgot password?</a>
          </motion.div>

          <motion.button
            type="submit"
            className="login-button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              <>
                <FaSignInAlt /> Login
              </>
            )}
          </motion.button>
        </form>

        
      </motion.div>

      <motion.div 
        className="login-decoration"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <div className="circle-1"></div>
        <div className="circle-2"></div>
        <div className="circle-3"></div>
      </motion.div>
    </motion.div>
  );
};

export default LoginPage;