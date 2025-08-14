import React from 'react';
import './TermsAndRegulations.css';

const TermsAndRegulations = () => {
  return (
    <div className="terms-container">
      <h1 className="terms-title">Terms and Regulations</h1>

      <section className="terms-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using our student portal, you agree to be bound by these Terms and Regulations. If you do not agree, please do not use the portal.
        </p>
      </section>

      <section className="terms-section">
        <h2>2. User Responsibilities</h2>
        <ul>
          <li>Use your real credentials and do not impersonate others.</li>
          <li>Keep your login information secure and confidential.</li>
          <li>Report any suspicious or unauthorized activity to the admin immediately.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>3. Data Use</h2>
        <p>
          Your academic data is used solely for educational purposes and to improve your user experience. We will not share your data without consent.
        </p>
      </section>

      <section className="terms-section">
        <h2>4. Misuse & Disciplinary Action</h2>
        <p>
          Any misuse, including attempts to access or alter others' records, will result in account suspension or further disciplinary measures.
        </p>
      </section>

      <section className="terms-section">
        <h2>5. Updates</h2>
        <p>
          These terms may be updated occasionally. Continued use of the portal implies acceptance of the latest version.
        </p>
      </section>

      <section className="terms-section">
        <h2>6. Contact</h2>
        <p>
          For inquiries about these terms, please email us at <a href="mailto:info@yourportal.com">info@yourportal.com</a>.
        </p>
      </section>
    </div>
  );
};

export default TermsAndRegulations;
