import React from 'react';
import { Link } from 'react-router-dom';
import { PiPalette, PiCamera, PiPaintBrush, PiPencilLine, PiDesktop, PiFilmStrip } from "react-icons/pi";
import './CoursesShared.css';

function DesignCourses() {
  const designCourses = [
    {
      id: 1,
      title: "Graphic Design Basics",
      instructor: "Alex Johnson",
      duration: "4 Weeks",
      level: "Beginner",
      description: "Create stunning visuals using Adobe Photoshop and Illustrator.",
      icon: <PiPalette className="course-icon" />,
      category: "Design"
    },
    {
      id: 2,
      title: "UI/UX Design Principles",
      instructor: "Sarah Kim",
      duration: "8 Weeks",
      level: "Intermediate",
      description: "Learn user-centered design for digital products and applications.",
      icon: <PiDesktop className="course-icon" />,
      category: "Design"
    },
    {
      id: 3,
      title: "Photography Masterclass",
      instructor: "Ansel Adams",
      duration: "6 Weeks",
      level: "All Levels",
      description: "Master composition, lighting, and post-processing techniques.",
      icon: <PiCamera className="course-icon" />,
      category: "Design"
    },
    {
      id: 4,
      title: "Motion Graphics",
      instructor: "David Finch",
      duration: "10 Weeks",
      level: "Intermediate",
      description: "Create engaging animations with After Effects and Cinema 4D.",
      icon: <PiFilmStrip className="course-icon" />,
      category: "Design"
    },
    {
      id: 5,
      title: "Illustration Techniques",
      instructor: "Emily Rodriguez",
      duration: "6 Weeks",
      level: "Beginner",
      description: "Develop your drawing skills and personal illustration style.",
      icon: <PiPaintBrush className="course-icon" />,
      category: "Design"
    },
    {
      id: 6,
      title: "Typography and Layout",
      instructor: "Paul Rand",
      duration: "5 Weeks",
      level: "Intermediate",
      description: "Master the art of type and page composition for print and digital.",
      icon: <PiPencilLine className="course-icon" />,
      category: "Design"
    }
  ];

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <h1>Design Courses</h1>
        <p>Unleash your creativity and develop professional design skills with our comprehensive programs.</p>
      </div>

      <div className="courses-grid">
        {designCourses.map((course) => (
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
        <h2>Want to expand your skillset?</h2>
        <p>Combine your design skills with technology or business knowledge for a competitive edge.</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/TechnologyCourses">
            <button className="cta-btn">Technology Courses</button>
          </Link>
          <Link to="/BusinessCourses">
            <button className="cta-btn">Business Courses</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DesignCourses;