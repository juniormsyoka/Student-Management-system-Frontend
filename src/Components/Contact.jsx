// ContactPage.jsx
import React from 'react';
import contactImage from '../assets/contactUs.jpeg'; // import the image
import { BsFillChatTextFill } from "react-icons/bs";
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-pageheading">
      <h1 >Contact Us</h1>
      {/* Displaying contact image */}
    <img src={contactImage} alt="Contact Us" className="contact-icon" />
      </div>
      <div className="contact_subheading">
      <p >If you have any questions or need 
        assistance, please fill out the form below 
        or reach out to us directly.</p>
      </div>
      
      
      

      <div className="contact-container">
        {/* Contact Form */}
        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your Name" required />
          </label>

          <label>
            Email
            <input type="email" name="email" placeholder="Your Email" required />
          </label>

          <label>
            Message
            <textarea name="message" placeholder="Your Message" required></textarea>
          </label>

          <button type="submit" className="submit-btn">Send Message</button>
        </form>

        {/* Contact Details */}
        <div className="contact-details">
          <h2>Get in Touch</h2>
          <p><strong>Email:</strong> <a href="#admin-login">Support@outlook.com</a> </p>
          <p><strong>Phone:</strong> <a href="#admin-login">+1 234 567 890</a> </p>
          
          {/* Social Media Links */}
          <div className="social-media">
            <h3>Follow Us</h3>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          
          < BsFillChatTextFill />
        </div>
      </div>
      <div className="contact-footer">
        <p>@2024 support@outlook.com </p>

      </div>
    </div>
  );
}

export default Contact;
