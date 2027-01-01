import React from "react";
import { MdSchool } from "react-icons/md";
import "./Education.css";

const Education = () => {
  const educationDetails = [
    {
      date: " Graduated: On 2026",
      title: "Bachelor of Science in Computer Science and Information Technology",
      subtitle: "Prithvi Narayan Campus (Pokhara, Nepal) - with first division",
    },
    {
      date: "Graduated: January 2022",
      title: "2nd Level, Computer Science",
      subtitle: "Spiral Galaxy College (Pokhara, Nepal) - with GPA 3.08",
    },
    {
      date: "Graduated: January 2020",
      title: "School Leaving Certificate (SLC/SEE)",
      subtitle: "Bal Mandir Secondary School (Pokhara, Nepal) - with GPA 3.3",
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
