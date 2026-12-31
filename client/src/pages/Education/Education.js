import React from "react";
import { MdSchool } from "react-icons/md";
import "./Education.css";

const Education = () => {
  const educationDetails = [
    {
      date: "Expected Graduation: June 2026",
      title: "Bachelors of Science in CSIT",
      subtitle: "Prithvi Narayan Campus (Pokhara, Nepal) - Currently in 7th Semester",
    },
    {
      date: "Graduated: January 2022",
      title: "2nd Level, Computer Science",
      subtitle: "SLP College (Pokhara, Nepal)",
    },
    {
      date: "Graduated: January 2020",
      title: "School Leaving Certificate (SLC/SEE)",
      subtitle: "Bal Manik SCollege (Pokhara, Nepal)",
    },
  ];

  return (
    <div className="education" id="education">
      <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
        Education Details
      </h2>
      <hr />
      <div className="timeline">
        {educationDetails.map((edu, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-icon">
              <MdSchool size={30} />
            </div>
            <div className="timeline-content">
              <span className="timeline-date">{edu.date}</span>
              <h3 className="timeline-title">{edu.title}</h3>
              <h4 className="timeline-subtitle">{edu.subtitle}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
