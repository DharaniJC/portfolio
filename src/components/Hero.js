import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import profile from '../assets/profile.jpg'; // We assume this exists based on App.js

const Hero = () => {
  return (
    <section id="home" className="section hero container">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="hero-subtitle">Welcome to my portfolio</span>
        <h1 className="hero-title">
          Hi, I'm <span className="gradient-text">J.C. Dharani</span>
        </h1>
        <h2 className="hero-role">Aspiring Software Developer</h2>
        <p className="hero-description">
          A passionate fresher with basic knowledge in React, Node, Python, and MySQL.
          I am excited to learn, ready to give my fullest cooperation to the company, and eager to learn and contribute to innovative projects!
        </p>

        <div className="hero-actions">
          <motion.a
            href="#contact"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            let's Integrate <FiArrowRight />
          </motion.a>
          <motion.button
            className="btn btn-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV <FiDownload />
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        className="hero-image-container"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-blob"></div>
        {/* Fallback to a placeholder if profile image fails to load or looks basic */}
        <img src={profile} alt="Dharani" className="hero-image" onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://ui-avatars.com/api/?name=Dharani&background=0D8ABC&color=fff&size=500';
        }} />
      </motion.div>
    </section>
  );
};

export default Hero;