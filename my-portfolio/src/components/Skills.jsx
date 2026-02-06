import React from "react";

const skills = ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Java", "Spring boot", "Python", "Machine Learning"];

const Skills = () => {
  return (
    <section id="skills">
      <div className="container">
        <h2>My Skills</h2>
        <div className="skills-list">
          {skills.map((skill, index) => (
            <span className="skill" key={index}>
              {skill}
            </span>
            
          ))}
          Frontend: React, HTML, CSS, JavaScript<br></br>
          Backend: Node.js, Express, Spring Boot<br></br>
          Database: MongoDB, MySQL<br></br>
          Tools: Git, GitHub, VS Code, Postman

        </div>
      </div>
    </section>
  );
};

export default Skills;
