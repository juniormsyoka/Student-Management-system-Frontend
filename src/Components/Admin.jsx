import React from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Support from '../assets/Support.jpg';
import './Admin.css';

function Admin() {
  return (
    <div className="admin-contact-page">
      <AdminHeader />
      <HeroSection />
      <ContactSection />
      <FrequentlyContacted />
      <HelpResources />
      <Footer />
    </div>
  );
}

function AdminHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userRole');
    navigate('/');
  }

  return (
    <header className="admin-header">
      <div className="logo">Admin Portal</div>
      <nav className="admin-nav">
        <Link to="/reports">Reports</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/contact" className="active">Contact Support</Link>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="admin-hero">
      <h1>Administrative Support Center</h1>
      <p>Access powerful tools, get technical assistance, and manage your institution's systems with our comprehensive admin portal.</p>
      <div className="hero-buttons">
        <button className="hero-contact-btn">Contact Support</button>
        <button className="hero-contact-btn">System Status</button>
      </div>
    </section>
  );
}

function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Your support request has been submitted!');
  };

  return (
    <section className="contact-section">
      <div className="contact-form-container">
        <h2>Submit Support Request</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Subject
            <input type="text" placeholder="Briefly describe your issue" required />
          </label>
          <label>
            Priority
            <select required>
              <option value="">Select priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
          <label>
            Email
            <input type="email" placeholder="Your contact email" required />
          </label>
          <label>
            Message
            <textarea 
              placeholder="Please provide detailed information about your issue" 
              rows="5"
              required
            ></textarea>
          </label>
          <button type="submit" className="submit-btn">
            Submit Request
          </button>
        </form>
      </div>
      <div className="contact-info">
        <div>
          <h2>Support Channels</h2>
          <p><strong>Email:</strong> admin-support@institution.edu</p>
          <p><strong>Phone:</strong> +1 (800) 123-4567</p>
          <p><strong>Emergency:</strong> +1 (800) 987-6543</p>
          <p><strong>Hours:</strong> 24/7 for critical issues</p>
          <div className="status-indicator">
            <span className="status-dot online"></span>
            <span>All systems operational</span>
          </div>
        </div>
        <div>
          <img src={Support} alt="Technical support team" className="Support_image" />
        </div>
      </div>
    </section>
  );
}

function FrequentlyContacted() {
  const departments = [
    { name: "Technical Support", email: "tech-support@institution.edu", phone: "x5001" },
    { name: "Billing & Finance", email: "finance@institution.edu", phone: "x6002" },
    { name: "Student Affairs", email: "student-affairs@institution.edu", phone: "x7003" },
    { name: "System Administration", email: "sysadmin@institution.edu", phone: "x8004" },
    { name: "Database Team", email: "dba@institution.edu", phone: "x9005" },
    { name: "Network Operations", email: "netops@institution.edu", phone: "x1006" }
  ];

  return (
    <section className="frequently-contacted">
      <h2>Key Support Departments</h2>
      <div className="contact-cards">
        {departments.map((dept, index) => (
          <ContactCard 
            key={index}
            name={dept.name}
            email={dept.email}
            phone={dept.phone}
          />
        ))}
      </div>
    </section>
  );
}

function ContactCard({ name, email, phone }) {
  return (
    <div className="contact-card">
      <h3>{name}</h3>
      <p>{email}</p>
      <p>Ext: {phone}</p>
    </div>
  );
}

function HelpResources() {
  const resources = [
    { title: "Admin Dashboard Guide", url: "#", description: "Complete guide to using the admin dashboard" },
    { title: "Troubleshooting Common Issues", url: "#", description: "Solutions for frequent technical problems" },
    { title: "System Setup and Requirements", url: "#", description: "Hardware and software specifications" },
    { title: "API Documentation", url: "#", description: "Technical reference for system integration" },
    { title: "Security Best Practices", url: "#", description: "Guidelines for maintaining system security" },
    { title: "User Management Handbook", url: "#", description: "Managing roles and permissions" }
  ];

  return (
    <section className="help-resources">
      <h2>Technical Documentation</h2>
      <p>Access our comprehensive technical resources and documentation:</p>
      <ul>
        {resources.map((resource, index) => (
          <li key={index}>
            <a href={resource.url}>
              {resource.title}
              <span className="resource-description">{resource.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="admin-footer">
      <p>© {new Date().getFullYear()} Institution Admin Portal v2.4.1</p>
      <p>Server Status: Operational | Last Updated: {new Date().toLocaleString()}</p>
    </footer>
  );
}

export default Admin;