import React, { useState, useEffect } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import { IoLogInSharp } from "react-icons/io5";
import { RiWhatsappFill } from "react-icons/ri";
import { AiFillInstagram, AiOutlineArrowRight } from "react-icons/ai";
import { FaSnapchat, FaChevronDown } from "react-icons/fa";
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LOGO from '../assets/logo_transparent.png';

function App() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <Header scrollPosition={scrollPosition} />
      <div className='hero-and-login'>
        <HeroSection />
        <LoginSection />
      </div>
      <Features />
      <Testimonials />
      <HowItWorks />
      <Footer />
    </div>
  );
}

function Header({ scrollPosition }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`header ${scrollPosition > 50 ? 'scrolled' : ''}`}>
      <div className="logo-container">
        <img src={LOGO} alt="Student Portal Logo" className="logo" />
      </div>
      <nav className={`nav ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <FaChevronDown className={`menu-icon ${menuOpen ? 'open' : ''}`} />
        </button>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <motion.section 
      className="hero"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className='hero-header'>Welcome to the Student Portal</h1>
      <p className='hero-paragraph'>Easily Access Your Academic Results and Stay Updated!!</p>
      <p className='hero-paragraph2'>Easily access your personalized results and academic records by
      entering your username and password in our secure portal. For
      administrators, our intuitive dashboard simplifies the management of
      student results, ensuring real-time updates are just a click away</p>
      <Link to="/Students">
        <motion.button 
          className="hero-login-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Access Your Results <AiOutlineArrowRight className="arrow-icon" />
        </motion.button>
      </Link>
    </motion.section>
  );
}

function Features() {
  const features = [
    {
      icon: "🔒",
      title: "Secure & Private",
      description: "Your data is safe and secure with encrypted access."
    },
    {
      icon: "⚡",
      title: "Quick Access",
      description: "Easily view your academic performance with just a few clicks."
    },
    {
      icon: "📞",
      title: "Admin Support",
      description: "Need help? Connect with admin staff directly for assistance."
    }
  ];

  return (
    <section className="features">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Key Features
      </motion.h2>
      <div className="feature-list">
        {features.map((feature, index) => (
          <Feature 
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function Feature({ icon, title, description, index }) {
  return (
    <motion.div 
      className="feature"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
}

function Testimonials() {
  const testimonials = [
    {
      text: "This platform makes accessing results so easy! I can check my grades anytime, anywhere.",
      author: "Student A",
      role: "Computer Science"
    },
    {
      text: "A great tool for students to stay updated on their academic progress. Saves me hours of work!",
      author: "Teacher B",
      role: "Mathematics Department"
    }
  ];

  return (
    <section className="testimonials">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        What People Are Saying
      </motion.h2>
      <div className="testimonial-list">
        {testimonials.map((testimonial, index) => (
          <Testimonial
            key={index}
            text={testimonial.text}
            author={testimonial.author}
            role={testimonial.role}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function Testimonial({ text, author, role, index }) {
  return (
    <motion.div 
      className="testimonial"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <p>"{text}"</p>
      <div className="author-info">
        <h4>{author}</h4>
        <span>{role}</span>
      </div>
    </motion.div>
  );
}

function HowItWorks() {
  const steps = [
    {
      number: "1",
      description: "Admins post marks online through our intuitive dashboard."
    },
    {
      number: "2",
      description: "Students log in securely to view their scores and academic records."
    },
    {
      number: "3",
      description: "Easy updates and editing capabilities for administrators."
    }
  ];

  return (
    <section className="how-it-works">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        How It Works
      </motion.h2>
      <div className="steps">
        {steps.map((step, index) => (
          <Step 
            key={index}
            number={step.number}
            description={step.description}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function Step({ number, description, index }) {
  return (
    <motion.div 
      className="step"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="step-number">{number}</div>
      <p>{description}</p>
    </motion.div>
  );
}

function LoginSection() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

 

  const [error, setError] = useState(null); 
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    console.log("Attempting login with username:", username, password);
    try {
      const response = await axios.post("https://localhost:44324/api/Auth/login", 
      {
        username, // Ensure correct key is sent   https://localhost:44324/api/Auth/login
        password,
      });   
      console.log("Logging in with:", username, password);

      
      const { token, role } = response.data;
      console.log("Login successful! Token:", token, "Role:", role);

      sessionStorage.setItem("authToken", token); // Store token in session storage
      sessionStorage.setItem("userRole", role);
     // Redirect based on role
      if (role === 'Instructor') {
        console.log("Space is for students, youre an admin")
        toast.error("Page reserved for Students!!")
         sessionStorage.removeItem("someKey");
      } else {
        navigate("/Students");
        console.log("student logged in successfully", username);
        toast.success("Welcome back @" + username);
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError("Invalid credentials! Please try again.");
    }
  };

  return (
    <motion.section 
      className="login-section"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h2 className='login-section-header'>Login to Access Your Results</h2>
      <form className="login-form">
        <input 
          type="text" 
          name="username"
          placeholder="Username" 
          value={username}
          onChange={(e) => setUserName(e.target.value)}
        />
        <input 
          type="password" 
          name="password"
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <motion.button 
          type="submit" 
          className="login-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogin}
        >
          Login
        </motion.button>
      </form>
      <p className='login-section-paragraph'>
        Admins can log in <Link to="/Admin" className="admin-link">here</Link>.
      </p>
    </motion.section>
  );
}

function Footer() {
  const socialLinks = [
    { icon: <RiWhatsappFill />, name: "WhatsApp" },
    { icon: <AiFillInstagram />, name: "Instagram" },
    { icon: <FaSnapchat />, name: "Snapchat" }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="contact-info">
          <p className='contact'>Contact us: info@outlook.com | +1 234 567 890</p>
          <div className="social-links">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href="#"
                aria-label={link.name}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      <div className="copyright">
        <p>© {new Date().getFullYear()} Student Portal. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;