import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiBookOpenText, PiChalkboardTeacher, PiCertificate, PiCode, PiDatabase, PiRobot, PiChartLineUp, PiCurrencyDollar, PiPalette, PiCamera } from "react-icons/pi";
import './Courses.css';

function Courses() {
  const [activeFilter, setActiveFilter] = useState("All");

  const allCourses = [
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
      title: "Digital Marketing Fundamentals",
      instructor: "Prof. John Doe",
      duration: "6 Weeks",
      level: "Intermediate",
      description: "Master SEO, social media marketing, and content strategy.",
      icon: <PiChartLineUp className="course-icon" />,
      category: "Business"
    },
    {
      id: 3,
      title: "Graphic Design Basics",
      instructor: "Alex Johnson",
      duration: "4 Weeks",
      level: "Beginner",
      description: "Create stunning visuals using Adobe Photoshop and Illustrator.",
      icon: <PiPalette className="course-icon" />,
      category: "Design"
    },
    {
      id: 4,
      title: "Data Science Essentials",
      instructor: "Dr. Emily Chen",
      duration: "10 Weeks",
      level: "Advanced",
      description: "Explore data analysis, machine learning, and visualization.",
      icon: <PiDatabase className="course-icon" />,
      category: "Technology"
    },
    {
      id: 5,
      title: "Financial Management",
      instructor: "Dr. Robert King",
      duration: "8 Weeks",
      level: "Intermediate",
      description: "Learn budgeting, financial analysis, and investment strategies.",
      icon: <PiCurrencyDollar className="course-icon" />,
      category: "Business"
    },
    {
      id: 6,
      title: "Photography Masterclass",
      instructor: "Ansel Adams",
      duration: "6 Weeks",
      level: "All Levels",
      description: "Master composition, lighting, and post-processing techniques.",
      icon: <PiCamera className="course-icon" />,
      category: "Design"
    },
    {
      id: 7,
      title: "Artificial Intelligence Fundamentals",
      instructor: "Dr. Michael Brown",
      duration: "10 Weeks",
      level: "Advanced",
      description: "Introduction to AI concepts including neural networks and NLP.",
      icon: <PiRobot className="course-icon" />,
      category: "Technology"
    },
    {
      id: 8,
      title: "Entrepreneurship 101",
      instructor: "Mark Cuban",
      duration: "6 Weeks",
      level: "Beginner",
      description: "Turn your ideas into successful business ventures.",
      icon: <PiChalkboardTeacher className="course-icon" />,
      category: "Business"
    }
  ];

  const categories = ["All", "Technology", "Business", "Design"];

  const filteredCourses = activeFilter === "All" 
    ? allCourses 
    : allCourses.filter(course => course.category === activeFilter);

  return (
    <div className="courses-page">
      {/* Hero Section */}
      <div className="courses-hero">
        <h1>Explore Our Courses</h1>
        <p>Enhance your skills with our expert-led programs. Start learning today!</p>
      </div>

      {/* Category Filters */}
      <div className="course-filters">
        {categories.map((category) => (
          <button 
            key={category} 
            className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="courses-grid">
        {filteredCourses.map((course) => (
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

      {/* Call-to-Action */}
      <div className="courses-cta">
        <h2>Want to explore more specialized courses?</h2>
        <p>Reach out to Us...</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/TechnologyCourses">
            <button className="cta-btn">Technology Courses</button>
          </Link>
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

export default Courses;