import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaKey, FaEnvelope, FaCheckCircle, FaLock } from 'react-icons/fa';
import './FAQ.css';

const FAQ2 = () => {
  const [activeTab, setActiveTab] = useState('student');

  const studentSteps = [
    "Go to the login page and click 'Forgot Password'",
    "Enter your registered email address",
    "Check your email for a password reset link",
    "Click the link and follow instructions to set a new password",
    "Login with your new credentials"
  ];

  const adminSteps = [
    "Contact your system administrator for a password reset",
    "Provide your employee ID for verification",
    "You'll receive a temporary password via secure channel",
    "Login with the temporary password",
    "Change your password immediately after login"
  ];

  return (
    <motion.div 
      className="faq-container password-reset"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="faq-header">
        <h1><FaKey /> Password Reset</h1>
        <p>Secure methods to regain access to your account</p>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'student' ? 'active' : ''}`}
          onClick={() => setActiveTab('student')}
        >
          <FaLock /> Student Reset
        </button>
        <button 
          className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('admin')}
        >
          <FaLock /> Admin Reset
        </button>
      </div>

      <div className="reset-steps">
        <h3>{activeTab === 'student' ? 'Student Password Reset:' : 'Admin Password Reset:'}</h3>
        
        <ul>
          {(activeTab === 'student' ? studentSteps : adminSteps).map((step, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <FaCheckCircle className="check-icon" />
              {step}
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="security-tip">
        <h3><FaKey /> Security Tip</h3>
        <p>Always create a strong password containing uppercase, lowercase, numbers, and special characters.</p>
      </div>
    </motion.div>
  );
};

export default FAQ2;