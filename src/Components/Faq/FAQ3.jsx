import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaQrcode } from 'react-icons/fa';
import './FAQ.css';

const FAQ3 = () => {
  const socialPlatforms = [
    {
      icon: <FaFacebook />,
      name: "Facebook",
      handle: "@StudentPortalOfficial",
      link: "https://facebook.com/StudentPortalOfficial"
    },
    {
      icon: <FaTwitter />,
      name: "Twitter",
      handle: "@StudentPortalHQ",
      link: "https://twitter.com/StudentPortalHQ"
    },
    {
      icon: <FaInstagram />,
      name: "Instagram",
      handle: "@StudentPortalGram",
      link: "https://instagram.com/StudentPortalGram"
    },
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      handle: "Student Portal Network",
      link: "https://linkedin.com/company/StudentPortalNetwork"
    },
    {
      icon: <FaYoutube />,
      name: "YouTube",
      handle: "Student Portal TV",
      link: "https://youtube.com/StudentPortalTV"
    }
  ];

  return (
    <motion.div 
      className="faq-container follow-us"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="faq-header">
        <h1>Follow Us</h1>
        <p>Connect with us on our social media platforms</p>
      </div>

      <div className="social-grid">
        {socialPlatforms.map((platform, index) => (
          <motion.a
            key={index}
            href={platform.link}
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
          >
            <div className="social-icon">{platform.icon}</div>
            <div className="social-info">
              <h3>{platform.name}</h3>
              <p>{platform.handle}</p>
            </div>
          </motion.a>
        ))}
      </div>

      <div className="qr-section">
        <div className="qr-code">
          <FaQrcode size={80} />
        </div>
        <div className="qr-info">
          <h3>Scan to Follow</h3>
          <p>Use your phone's camera to scan this QR code and visit our social media hub</p>
        </div>
      </div>

      <div className="newsletter">
        <h3>Subscribe to Our Newsletter</h3>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email address" />
          <button>Subscribe</button>
        </div>
      </div>
    </motion.div>
  );
};

export default FAQ3;