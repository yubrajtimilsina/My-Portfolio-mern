import React, { useState } from "react";
import Book from "../../images/book.png";
import "./Projects.css";

const projects = [
 {
  name: "Shoe Store E-commerce Website",
  category: ["Full-stack",  "Group-Project"],
  description: "A full-stack shopping platform featuring a customer storefront, backend API, and a separate admin dashboard for managing products and orders.",
  image: "https://static.vecteezy.com/system/resources/previews/012/335/181/non_2x/mobile-shopping-concept-a-man-and-a-woman-buy-things-in-the-online-store-through-a-big-smartphone-e-commerce-and-online-shopping-illustration-in-flat-style-vector.jpg",
  technologies: ["Node.js", "Express", "React", "MongoDB", "Next.js", "Tailwind CSS"],
  links: [
    {
      name: "Frontend",
      url: "https://github.com/yubrajtimilsina/nike-frontend",
    },
    {
      name: "Backend",
      url: "https://github.com/yubrajtimilsina/nike-backend",
    },
    {
      name: "Admin Panel",
      url: "https://github.com/yubrajtimilsina/admin-panel",
    },
  ],
},
{
    name: "Code Practice Platform",
    category: "Full-stack",
    description: "A full-stack online coding practice platform designed to help developers improve their programming skills by solving coding challenges in multiple programming languages. The platform includes a frontend interface, backend API, and Judge0 execution environment for compiling and executing submitted code.",
    image: "https://th.bing.com/th/id/OIP.8V8e-RSRnHtMgLGHViNCaAHaE8?w=255&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Monaco Editor", "Docker", "Judge0"],
    link: "https://github.com/yubrajtimilsina/Code_practice_website",
  },
  {
    name: "Bookstore Application",
    category: "Full-stack",
    description: "A bookstore application built with React and the MERN stack.",
    image: Book,
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/yubrajtimilsina/bookstore",
  },
  {
    name: "Food Ordering App",
    category: "UI/UX",
    description: "A restaurant ordering experience designed as a Figma prototype.",
    image: "https://i.pinimg.com/736x/40/25/26/4025261b4df426168b8da38093b83a66.jpg",
    technologies: ["Figma", "UI/UX"],
    link: "https://www.figma.com/proto/WH26piQd9T4TVqVTjUScb0/Portfolio?page-id=137%3A2&type=design&node-id=141-3&viewport=536%2C375%2C1&t=rAtqKAJQECUcaL0Y-1&scaling=scale-down&starting-point-node-id=141%3A3",
  },
  {
    name: "Pet Adoption Platform",
    category: "Full-stack",
    description: "A pet adoption platform concept using the MERN stack.",
    image: "https://img.freepik.com/free-vector/pet-adoption-concept-illustration_114360-7050.jpg",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    links: [
    {
      name: "Frontend",
      url: "https://github.com/yubrajtimilsina/PetAdaption_Frontend",
    },
    {
      name: "Backend",
      url: "https://github.com/yubrajtimilsina/PetAdaption_Backend",
    },
    ],
  },
];

const filters = ["All", "Full-stack", "UI/UX"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter
  );

  return (
    <section className="project" id="projects" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">Selected projects</h2>
      <p className="section-sub-title">
        A few things I’ve built and designed with the technologies I enjoy.
      </p>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            className={`project-filter${activeFilter === filter ? " active" : ""}`}
            type="button"
            key={filter}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "Full-stack" ? "Full stack" : filter}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-card-image">
              <img src={project.image} alt="" loading="lazy" />
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-card-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul className="project-technologies" aria-label={`${project.name} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              {project.links ? (
  <div className="project-links">
    {project.links.map((item) => (
      <a
        key={item.name}
        className="project-link"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {item.name} <span aria-hidden="true">↗</span>
      </a>
    ))}
  </div>
) : project.link ? (
  <a
    className="project-link"
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
  >
    View project <span aria-hidden="true">↗</span>
  </a>
) : (
  <span className="project-link project-link-disabled">
    Project link coming soon
  </span>
)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
