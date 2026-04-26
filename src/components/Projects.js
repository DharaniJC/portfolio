import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import hospitalityImg from '../assets/hospitality.jpg'; // We'll assume the user saves the image here
import helmetImg from '../assets/helmet.jpg'; // We'll assume the user saves the image here

const Projects = () => {
  const projects = [
    {
      title: "Hospitality Management System",
      description: "A comprehensive web application designed to manage hospitality operations efficiently, providing seamless user experiences and robust data handling.",
      tech: ["React", "Node.js", "CSS"],
      github: "#",
      live: "#",
      image: hospitalityImg
    },
    {
      title: "Helmet and Number Plate Detection",
      description: "A computer vision project capable of detecting whether a rider is wearing a helmet and identifying the vehicle's number plate for safety and compliance tracking.",
      tech: ["Python", "OpenCV", "Machine Learning"],
      github: "#",
      live: "#",
      image: helmetImg
    }
  ];

  return (
    <section id="projects" className="section container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="glass-card project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className="project-image-wrapper">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div className="project-image-placeholder">
                  {project.title.charAt(0)}
                </div>
              )}
            </div>

            <div className="project-content">
              <div className="project-tech">
                {project.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>

              <h3 className="gradient-text">{project.title}</h3>
              <p>{project.description}</p>


            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;