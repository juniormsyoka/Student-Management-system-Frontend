import React from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy">
      <h1 className="privacy-title">Privacy Policy</h1>
      <section className="privacy-section">
        <h2>Your Privacy Matters</h2>
        <p>
          We are committed to protecting your privacy. This privacy policy outlines how your personal information is collected, used, and safeguarded.
        </p>
      </section>

      <section className="privacy-section">
        <h2>What We Collect</h2>
        <ul>
          <li>Personal identification (name, email, ID)</li>
          <li>Academic information and results</li>
          <li>Login credentials (encrypted)</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>How We Use Your Information</h2>
        <p>
          We use your information to provide a secure and personalized experience:
        </p>
        <ul>
          <li>Display academic results</li>
          <li>Admin communication and support</li>
          <li>Improving system services and security</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>Security</h2>
        <p>
          We take security seriously and use advanced encryption and authentication mechanisms to ensure your data is protected.
        </p>
      </section>

      <section className="privacy-section">
        <h2>Cookies</h2>
        <p>
          This portal may use cookies to enhance your experience. You can choose to disable them in your browser settings.
        </p>
      </section>

      <section className="privacy-section">
        <h2>Contact Us</h2>
        <p>
          If you have any questions regarding our privacy policy, please contact us at <a href="mailto:info@yourportal.com">info@yourportal.com</a>.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
