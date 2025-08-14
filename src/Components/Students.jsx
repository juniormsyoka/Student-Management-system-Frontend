// StudentContactPage.jsx
import React, {useState} from 'react';
import './Students.css';
import FirstStudent from './methods/FirstStudent';
import StudentsRanking from './methods/StudentsRanking'
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { useAuth } from './AuthContext';
import { decodeJwt } from './jwtUtils';
import axios from 'axios';

import 'react-toastify/dist/ReactToastify.css';

import { useQuery } from '@tanstack/react-query';

import { FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

function Student() {
  const [rankInfo, setRankInfo] = useState("");
  const [firstStudentResult, setFirstStudentResult] = useState("");
  const [StudentResult, setStudentResult] = useState("");
  const navigate = useNavigate();
  
  

  const getFirstStudent= async()=>{
    const FirstStudent_URL="https://localhost:44324/FirstStudent/FirstStudentInfo"

     try{
      const response = await fetch(FirstStudent_URL,
        {method:"GET",}
      );
      if(response.ok){
      /*  toast.success('fetch success!!') */
        const data=await response.json();
        setFirstStudentResult(data);
        console.log(data);
      }else{
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
     }catch(error){
        throw(error);
     }
    }
  
    
    const getStudentsRanking= async()=>{
       const token = sessionStorage.getItem("authToken");
      const StudentsRanking_URL="https://localhost:44324/api/RankingStudent/Studentsranking"
         // "https://localhost:44324/api/Ranking/RankInformation"
          //'https://localhost:44324/api/Ranking/RankInformation'
      try{
       const response = await fetch(StudentsRanking_URL,
         {method:"GET",
           headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`, // attach the token
  },
         }
       );
       if(response.ok){
       /*  toast.success('fetch success!!')*/
         const data=await response.json();
         setStudentResult(data);
         console.log(data);
       }
      }catch(error){
         throw(error);
      }
     }
  
  //gets a single students data...

const handleRedirect= async()=>{
navigate("/Dashboard");

}


     

     
  

  return (
    <div className="student-contact-page">
      <StudentHeader />
      <main className="main-content">
        <HeroSection />
        <section className="results-section">
          <Results
            firstStudentResult={firstStudentResult}
            getFirstStudent={getFirstStudent}
            StudentResult={StudentResult}
            getStudentsRanking={getStudentsRanking}
            rankInfo={rankInfo}
            handleRedirect={handleRedirect}
          />
        </section>
        <ContactSection />
        <ResourcesSection />
      </main>
      <Footer />
    </div>
  );
}

// Student Header Component
function StudentHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('authToken');
    navigate('/');
  };
  return (
    <header className="student-header">
      <div className="logo">Student Portal</div>
      <nav className="student-nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/Courses" className="nav-link">Courses</Link>
        <Link to="/Contact" className="nav-link active">Contact Us</Link>
        <button onClick={handleLogout} className="nav-link">Logout</button>
      </nav>
    </header>
  );
}


// Hero Section Component
function HeroSection() {
  return (
    <section className="student-hero">
      <h1>We're Here to Help!</h1>
      <p>If you have questions or need assistance, feel free to reach out. We’re just a message away.</p>
      <Link to="/Contact">
        <button className="hero-contact-btn">Get in Touch</button>
      </Link>
    </section>
  );
}

// Results Section
function Results({
  firstStudentResult,
  getFirstStudent,
  getStudentsRanking,
  StudentResult,
  rankInfo,
  handleRedirect
}) {
  return (
    <div className="results-cards">
      <div className="result-card">
        <h2>First Student Results</h2>
        <button className="primary-btn" onClick={getFirstStudent}>Get Results</button>
        {firstStudentResult ? (
          <FirstStudent data={firstStudentResult} />
        ) : (
          <p className="muted">No results yet.</p>
        )}
      </div>
      <div className="result-card">
        <h2>Overall Rank Information</h2>
        <button className="primary-btn" onClick={getStudentsRanking}>...</button>
        {StudentResult ? (
          <StudentsRanking data={StudentResult} />
        ) : (
          <p className="muted">No results yet to be displayed</p>
        )}
      </div>
      <div className="result-card">
        <h2>View your results</h2>
        <button className="primary-btn" onClick={handleRedirect}>...</button>
       
      </div>
    </div>
  );
}

// Contact Form Section
function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-form-container">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <label>
            Name
            <input type="text" placeholder="Your Name" required />
          </label>
          <label>
            Email
            <input type="email" placeholder="Your Email" required />
          </label>
          <label>
            Message
            <textarea placeholder="How can we assist you?" required></textarea>
          </label>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
      <div className="contact-info">
        <h2>Contact Information</h2>
        <p><FaEnvelope /> support@studentportal.edu</p>
        <p><FaPhone /> +1 123 456 7890</p>
      </div>
    </section>
  );
}

// Resources Section
function ResourcesSection() {
  return (
    <section className="resources-section">
      <h2>Quick Links & FAQs</h2>
      <ul>
        <li><Link to="/FAQ1">How to view your results</Link></li>
        <li><Link to="/FAQ2">How to reset your password</Link></li>
        <li><Link to="/FAQ3">Common troubleshooting tips</Link></li>
      </ul>
      <div className="social-media">
        <h3>Follow Us</h3>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="student-footer">
      <p>&copy; 2025 Student Portal. All rights reserved.</p>
      <p>Contact us: support@studentportal.edu</p>
    </footer>
  );
}

export default Student;
