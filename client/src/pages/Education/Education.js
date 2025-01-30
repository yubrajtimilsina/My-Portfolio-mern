import React from "react";
import { MdSchool } from "react-icons/md";
import "./Education.css";

const Education = () => {
  const educationDetails = [
    {
      date: "2022 - Present",
      title: "BSc.CSIT",
      subtitle: "Prithvi Narayan Campus",
    },
    {
      date: "2018 - 2021",
      title: "Computer Science",
      subtitle: "Spiral Galaxy Secondary School",
    },
    {
      date: "Batch:2018",
      title: "SEE",
      subtitle: "Bal Mandir Secondary School",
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
