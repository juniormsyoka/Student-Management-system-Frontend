import React from 'react';
import { Link } from 'react-router-dom';
import { PiCode, PiDatabase, PiRobot, PiCloud, PiLock } from "react-icons/pi";
import './CoursesShared.css';

function TechnologyCourses() {
  const techCourses = [
    {
      id: 1,
      title: "Introduction to Programming",
      instructor: "Dr. Jane Smith",
      duration: "8 Weeks",
      level: "Beginner",
      description: "Learn the fundamentals of programming with Python. No prior experience required.",
      icon: <PiCode className="course-icon" />,
      category: "Technology"
    },
    {
      id: 2,
      title: "Advanced Web Development",
      instructor: "Prof. Alex Johnson",
      duration: "10 Weeks",
      level: "Intermediate",
      description: "Master modern web development with React, Node.js, and MongoDB.",
      icon: <PiCode className="course-icon" />,
      category: "Technology"
    },
    {
      id: 3,
      title: "Data Science Essentials",
      instructor: "Dr. Emily Chen",
      duration: "12 Weeks",
      level: "Advanced",
      description: "Explore data analysis, machine learning, and visualization techniques.",
      icon: <PiDatabase className="course-icon" />,
      category: "Technology"
    },
    {
      id: 4,
      title: "Artificial Intelligence Fundamentals",
      instructor: "Dr. Michael Brown",
      duration: "10 Weeks",
      level: "Advanced",
      description: "Introduction to AI concepts including neural networks and natural language processing.",
      icon: <PiRobot className="course-icon" />,
      category: "Technology"
    },
    {
      id: 5,
      title: "Cloud Computing with AWS",
      instructor: "Sarah Wilson",
      duration: "6 Weeks",
      level: "Intermediate",
      description: "Learn to deploy and manage applications on Amazon Web Services.",
      icon: <PiCloud className="course-icon" />,
      category: "Technology"
    },
    {
      id: 6,
      title: "Cybersecurity Basics",
      instructor: "James Peterson",
      duration: "8 Weeks",
      level: "Beginner",
      description: "Essential cybersecurity principles and best practices for developers.",
      icon: <PiLock className="course-icon" />,
      category: "Technology"
    }
  ];

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <h1>Technology Courses</h1>
        <p>Master the digital world with our cutting-edge technology programs taught by industry experts.</p>
      </div>

      <div className="courses-grid">
        {techCourses.map((course) => (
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
        <h2>Want to explore other fields?</h2>
        <p>Check out our business and design courses to expand your skill set.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/BusinessCourses">
            <button className="cta-btn">Business Courses</button>
          </Link>
          <Link to="/DesignCourses">
            <button className="cta-btn">Design Courses</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TechnologyCourses;