import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section container">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <div className="about-grid">
        <motion.div 
          className="glass-card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="gradient-text">My Journey</h3>
          <p>
            As a fresh graduate, my journey into tech is driven by an intense curiosity for how things work. 
            Although I don't have formal industry experience yet, I have spent my time building foundational knowledge in React, Node, Python, MySQL, HTML, and CSS.
          </p>
          <p>
            I am highly motivated, ready to learn, and excited to take on new challenges. I am fully prepared to give my utmost cooperation to the company, adapt quickly to new environments, and contribute positively to any team I join.
          </p>
        </motion.div>

        <motion.div 
          className="about-stats"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="glass-card stat-card">
            <div className="stat-number">Fresher</div>
            <div className="stat-label">Experience</div>
          </div>
          <div className="glass-card stat-card">
            <div className="stat-number">2</div>
            <div className="stat-label">Major Projects</div>
          </div>
          <div className="glass-card stat-card">
            <div className="stat-number">6+</div>
            <div className="stat-label">Tech Skills</div>
          </div>
          <div className="glass-card stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Enthusiasm</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;