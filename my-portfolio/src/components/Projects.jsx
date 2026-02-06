import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "SkillBridge",
    description:
      "SkillBridge is a web application that connects daily wage workers with nearby job opportunities through a digital platform. Workers can list their skills and location, and employers can quickly find and hire suitable workers without visiting physical labour chowks.",
    image: "/images/project1.jpeg",
    link: "https://github.com/Ramprabhav/SkillBridge.git",
  },
   {
    title: "Airbnb clone",
    description:
      "An Airbnb clone is a platform to list, find, and book stays,replicating Airbnb’s core features for hosts and guests",
    image: "/images/project3.png",
    link: "https://github.com/Ramprabhav/SkillBridge.git",
  },
  {
    title: "Face And Uniform Attendence System",
    description: "A Face and Uniform Attendance System automates attendance using computer vision,verifying both facial identity and uniform compliance for accuracy.",
    image: "/images/project2.png",
    link: "https://github.com/Ramprabhav/Face-And-Uniform-Attendance-System.git",
  },
];

const cardVariants = {
  offscreen: { y: 100, opacity: 0 },
  onscreen: { 
    y: 0, 
    opacity: 1, 
    transition: { type: "spring", bounce: 0.4, duration: 0.8 } 
  }
};

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={index}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
            >
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noreferrer">
                View Code
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
