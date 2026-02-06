import React from "react";
import "./certificate.css";

const certificates = [
  {
    title: "Web Development Certificate",
    issuer: "Apna College",
    image: "/web development.png",
  },
  {
    title: "DSA Certificate",
    issuer: "Apna College",
    image: "/dsa.png",
  },
  {
    title: "Machine Learning",
    issuer: "Geeknoik pvt Company",
    image: "/machine.png",
  },
];

function Certificate() {
  return (
    <section id="certificates" className="certificate-section">
      <h2>My Certificates</h2>

      <div className="certificate-grid">
        {certificates.map((cert, index) => (
          <div key={index} className="certificate-card">
            <img src={cert.image} alt={cert.title} />
            <h3>{cert.title}</h3>
            <p>{cert.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificate;
