import React from "react";
import { motion } from "framer-motion";
import { FcAbout, FcBiotech, FcContacts, FcHome, FcManager, FcReading } from "react-icons/fc";
import { FaAward } from "react-icons/fa";
import { GoProject } from "react-icons/go";
import ProfilePic from "../../images/yubraj.jpg";
import "./Menus.css";

const menuItems = [
  { id: "home", label: "Home", icon: <FcHome /> },
  { id: "about", label: "About", icon: <FcAbout /> },
  { id: "education", label: "Education", icon: <FcReading /> },
  { id: "techstack", label: "Tech Stack", icon: <FcBiotech /> },
  { id: "projects", label: "Projects", icon: <GoProject /> },
  { id: "work", label: "Experience", icon: <FcManager /> },
  { id: "certificates", label: "Certificates", icon: <FaAward /> },
  { id: "contact", label: "Contact", icon: <FcContacts /> },
];

const Menus = ({ toggle }) => (
  <>
    {toggle && (
      <motion.div
        className="navbar-profile-pic"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <img src={ProfilePic} alt="Yubraj Timilsina" />
      </motion.div>
    )}
    <nav className={`nav-items${toggle ? " is-expanded" : ""}`} aria-label="Portfolio sections">
      {menuItems.map(({ id, label, icon }) => (
        <a className="nav-link" href={`#${id}`} key={id} aria-label={label} title={toggle ? undefined : label}>
          {icon}
          {toggle && <span>{label}</span>}
        </a>
      ))}
    </nav>
  </>
);

export default Menus;
