import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="section container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.h2>

      <div className="contact-container">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="gradient-text">Let's Talk</h3>
          <p>
            Excited to take on new challenges and opportunities. If you’re building something impactful and need a passionate contributor, let’s connect.
          </p>

          <div className="contact-item">
            <div className="contact-icon-wrapper">
              <FiMail />
            </div>
            <div className="contact-details">
              <h4>Email</h4>
              <p>dharanimouli53460@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-wrapper">
              <FiPhone />
            </div>
            <div className="contact-details">
              <h4>Phone</h4>
              <p>+91 9585845324</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon-wrapper">
              <FiMapPin />
            </div>
            <div className="contact-details">
              <h4>Location</h4>
              <p>TamilNadu, India</p>
            </div>
          </div>

          <div className="social-links">
            <a href="https://dharanijc.github.io/" className="social-link"><FiGithub /></a>
            <a href="www.linkedin.com/in/j-c-dharani" className="social-link"><FiLinkedin /></a>
            <a href="#" className="social-link"><FiTwitter /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="glass-card contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" className="form-input" placeholder="" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-input" placeholder="" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea className="form-textarea" placeholder=""></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;