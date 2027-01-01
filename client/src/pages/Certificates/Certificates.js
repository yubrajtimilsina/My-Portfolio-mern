import React from 'react';
import './Certificates.css';
import { FaAward } from 'react-icons/fa';

const certificates = [
   {
    title: "Full-Stack Development",
    organization: "Samarth Technical Research and Innovations Pvt. Ltd. (SATRI) · On-site",
    description: "Practical experience building full-stack applications with MongoDB, Express, React,Tailwind CSS and Node.js.",
  },
  {
    title: "Web Development Internship",
    organization: "Digital Pathshala · Remote",
    description: "Hands-on experience in web development and design.",
  },
  {
    title: "MERN Stack Development",
    organization: "Digital Pathshala",
    description: "Practical experience building full-stack applications with MongoDB, Express, React, and Node.js.",
  },
];

const Certificates = () => {
  return (
    <section className="certificates-section" id="certificates" aria-labelledby="certificates-title">
      <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
        <span id="certificates-title">Certificates</span>
      </h2>
      <hr />
      <div className="certificate-grid">
        {certificates.map((certificate) => (
          <article className="certificate-item" key={certificate.title}>
            <FaAward className="certificate-icon" aria-hidden="true" />
            <div>
              <h3>{certificate.title}</h3>
              <p className="certificate-organization">{certificate.organization}</p>
              <p>{certificate.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
