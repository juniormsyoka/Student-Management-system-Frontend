import React from 'react';
import { Link } from 'react-router-dom';
import { PiChartLineUp, PiCurrencyDollar, PiHandshake, PiNotebook, PiStorefront, PiTrendUp } from "react-icons/pi";
import './CoursesShared.css';

function BusinessCourses() {
  const businessCourses = [
    {
      id: 1,
      title: "Digital Marketing Fundamentals",
      instructor: "Prof. John Doe",
      duration: "6 Weeks",
      level: "Intermediate",
      description: "Master SEO, social media marketing, and content strategy for business growth.",
      icon: <PiTrendUp className="course-icon" />,
      category: "Business"
    },
    {
      id: 2,
      title: "Financial Management",
      instructor: "Dr. Robert King",
      duration: "8 Weeks",
      level: "Intermediate",
      description: "Learn budgeting, financial analysis, and investment strategies.",
      icon: <PiCurrencyDollar className="course-icon" />,
      category: "Business"
    },
    {
      id: 3,
      title: "Business Analytics",
      instructor: "Lisa Wong",
      duration: "10 Weeks",
      level: "Advanced",
      description: "Use data to drive business decisions and improve performance.",
      icon: <PiChartLineUp className="course-icon" />,
      category: "Business"
    },
    {
      id: 4,
      title: "Entrepreneurship 101",
      instructor: "Mark Cuban",
      duration: "6 Weeks",
      level: "Beginner",
      description: "Turn your ideas into successful business ventures.",
      icon: <PiStorefront className="course-icon" />,
      category: "Business"
    },
    {
      id: 5,
      title: "Strategic Management",
      instructor: "Prof. Susan Lee",
      duration: "8 Weeks",
      level: "Advanced",
      description: "Develop strategies for long-term business success.",
      icon: <PiNotebook className="course-icon" />,
      category: "Business"
    },
    {
      id: 6,
      title: "Negotiation Skills",
      instructor: "Chris Voss",
      duration: "4 Weeks",
      level: "Intermediate",
      description: "Master the art of negotiation in business contexts.",
      icon: <PiHandshake className="course-icon" />,
      category: "Business"
    }
  ];

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <h1>Business Courses</h1>
        <p>Develop the skills to succeed in today's competitive business environment with our expert-led programs.</p>
      </div>

      <div className="courses-grid">
        {businessCourses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-icon-container">
              {course.icon}
              <span className="course-level">{course.level}</span>
            </div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p className="course-instructor">{course.instructor}</p>
              <p className="course-description">{course.description}</p>
              <div className="course-meta">
                <span>{course.duration}</span>
                <span>{course.category}</span>
              </div>
              <button className="enroll-btn">Enroll Now</button>
            </div>
          </div>
        ))}
      </div>

      <div className="courses-cta">
        <h2>Interested in other disciplines?</h2>
        <p>Explore our technology and design courses to complement your business knowledge.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/TechnologyCourses">
            <button className="cta-btn">Technology Courses</button>
          </Link>
          <Link to="/DesignCourses">
            <button className="cta-btn">Design Courses</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BusinessCourses;