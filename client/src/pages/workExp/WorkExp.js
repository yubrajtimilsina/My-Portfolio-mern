import React from "react";
import "./WorkExp.css";

const WorkExp = () => {
  return (
    <div className="work" id="work">
      <div className="container work-exp">
        <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
          Work Experience
        </h2>
        <hr />

        <div className="work-experience-list">

          {/* SATRI Internship */}
          <div className="work-experience-content">
            <h3>Samarth Technical Research and Innovations Pvt. Ltd. (SATRI)</h3>
            <p>November 2025 – Present</p>
            <p>
              <strong>Web Development Intern | On-site</strong>
            </p>
            <p>Pokhara, Gandaki, Nepal</p>

            <ul>
              <li>
                Working on full-stack web development using the MERN stack
                (MongoDB, Express.js, React.js, and Node.js).
              </li>
              <li>
                Developing responsive user interfaces and implementing
                backend functionality for web applications.
              </li>
              <li>
                Working with RESTful APIs, database integration, debugging,
                and application development.
              </li>
              <li>
                Collaborating on project development while improving
                practical software engineering and problem-solving skills.
              </li>
            </ul>

            <p className="work-tech">
              <strong>Technologies: MERN Stack | Web Development</strong>
            </p>
          </div>

          {/* Digital Pathshala Internship */}
          <div className="work-experience-content">
            <h3>Digital Pathshala</h3>
            <p>March 2025 – June 2025</p>
            <p>
              <strong>Full-stack Web Development Intern | Remote</strong>
            </p>

            <ul>
              <li>
                Gained hands-on full-stack web development experience using
                the MERN stack.
              </li>
              <li>
                Contributed to production-level projects, implemented
                responsive UI components with React, and created RESTful
                APIs using Node.js, Express, and MongoDB.
              </li>
              <li>
                Assisted with debugging, testing, and documenting software
                features.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WorkExp;