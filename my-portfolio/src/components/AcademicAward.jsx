import React from "react";
import "./academicAward.css";

const awards = [
  {
    title: "Top Performer in B.Tech Semester",
    description: "Secured highest marks in the 1st year semester examinations.",
    year: "2022-23",
  },
  {
     title: "Top Performer in B.Tech Semester",
    description: "Secured highest marks in the 2nd year semester examinations.",
    year: "2023-24",
  },
  {
     title: "Top Performer in B.Tech Semester",
    description: "Secured highest marks in the 3nd year semester examinations.",
    year: "2024-25",
  },
];

function AcademicAward() {
  return (
    <section id="awards" className="award-section">
      <h2>Academic Awards</h2>

      <div className="award-grid">
        {awards.map((award, index) => (
          <div key={index} className="award-card">
            <h3>{award.title}</h3>
            <p>{award.description}</p>
            <span className="award-year">{award.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AcademicAward;
