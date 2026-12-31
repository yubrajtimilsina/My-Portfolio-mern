import React, { useState } from "react";
import { AiOutlineMenuFold } from "react-icons/ai";
import { FaAward } from "react-icons/fa";
import { FcAbout, FcBiotech, FcContacts, FcHome, FcManager, FcReading } from "react-icons/fc";
import { GiHamburgerMenu } from "react-icons/gi";
import { GoProject } from "react-icons/go";
import "./MobileNav.css";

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

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="mobile-nav">
      <div className="mobile-nav-header">
        <a className="mobile-nav-title" href="#home" onClick={closeMenu}>
          Yubraj Timilsina
        </a>
        <button
          className="mobile-nav-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? <AiOutlineMenuFold size={28} /> : <GiHamburgerMenu size={28} />}
        </button>
      </div>
      <nav
        className={`mobile-nav-menu${open ? " open" : ""}`}
        id="mobile-navigation"
        aria-label="Portfolio sections"
        aria-hidden={!open}
        inert={!open}
      >
        {menuItems.map(({ id, label, icon }) => (
          <a className="nav-link" href={`#${id}`} key={id} onClick={closeMenu}>
            {icon}
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
};

export default MobileNav;
