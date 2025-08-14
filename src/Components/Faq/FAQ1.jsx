import React from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown, FaLaptop, FaMobileAlt, FaSearch } from 'react-icons/fa';
import './FAQ.css';

const FAQ1 = () => {
  const steps = [
    {
      icon: <FaLaptop />,
      title: "Step 1: Access the Portal",
      description: "Visit our student portal website using any web browser on your computer or mobile device."
    },
    {
      icon: <FaSearch />,
      title: "Step 2: Login",
      description: "Enter your student ID and password in the login fields. Make sure your credentials are correct."
    },
    {
      icon: <FaMobileAlt />,
      title: "Step 3: Navigate to Results",
      description: "Once logged in, click on the 'Academic Results' tab in the main menu."
    },
    {
      icon: <FaChevronDown />,
      title: "Step 4: Select Semester",
      description: "Choose the academic semester you wish to view results for from the dropdown menu."
    }
  ];

  return (
    <motion.div 
      className="faq-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="faq-header">
        <h1>How to View Your Results</h1>
        <p>Follow these simple steps to access your academic records</p>
      </div>

      <div className="steps-container">
        {steps.map((step, index) => (
          <motion.div 
            key={index}
            className="step-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="step-icon">{step.icon}</div>
            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="faq-extra">
        <h3>Need additional help?</h3>
        <p>If you encounter any issues, please contact our support team at <a href="mailto:support@studentportal.edu">support@studentportal.edu</a></p>
      </div>
    </motion.div>
  );
};

export default FAQ1;