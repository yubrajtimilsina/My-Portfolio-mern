import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineMenuFold } from "react-icons/ai";
import { Link } from "react-scroll";
import { FcHome } from "react-icons/fc";
import { FcAbout } from "react-icons/fc";
import { FcManager } from "react-icons/fc";
import { FcBiotech } from "react-icons/fc";
import { FcReading } from "react-icons/fc";
import { GoProject } from "react-icons/go";
import { FcContacts } from "react-icons/fc";
import "./MobileNav.css";
const MobileNav = () => {
  const [open, setOpen] = useState(false);

  //handle open
  const handleOpen = () => {
    setOpen(!open);
  };

  // handle menu clicks
  const handleMenuClick = () => {
    setOpen(false);
  };
  return (
    <>
      <div className="mobile-nav">
        <div className="mobile-nav-header">
          {open ? (
            <AiOutlineMenuFold
              size={30}
              className="mobile-nav-icon"
              onClick={handleOpen}
            />
          ) : (
            <GiHamburgerMenu
              size={30}
              className="mobile-nav-icon"
              onClick={handleOpen}
            />
          )}

          <span className="mobile-nav-title">My Portfolio App</span>
        </div>
        {open && (
          <div className="mobile-nav-menu">
            <div className='nav-items'>
                    <div className='nav-item'> 
                        <div className='nav-link'>
                        <Link
                              to="home"
                              spy={true}
                              smooth={true}
                              offset={-100}
                              duration={100}
                              onClick={handleOpen}
                            >
                            <FcHome />
                            Home
                            </Link>
                            </div>
                    <div className='nav-link'>
                      <Link
                      to="about"
                              spy={true}
                              smooth={true}
                              offset={-100}
                              duration={100}
                              onClick={handleOpen}
                              >
                              <FcAbout />
                            About
                           
                      </Link>
                      </div>
            
                            <div className='nav-link'>
                              <Link
                               to="education"
                                       spy={true}
                                       smooth={true}
                                       offset={-100}
                                       duration={100}
                                       onClick={handleOpen}
                              >
                            <FcReading />
                            Education
                            </Link>
                            </div>
                    
                     <div className='nav-link'>
                     <Link
                               to="techstack"
                                       spy={true}
                                       smooth={true}
                                       offset={-100}
                                       duration={100}
                                       onClick={handleOpen}
                              >
                            <FcBiotech />
                            Tech Stack
                            </Link>
                            </div>
                     
                      
                     <div className='nav-link'>
                     <Link
                               to="projects"
                                       spy={true}
                                       smooth={true}
                                       offset={-100}
                                       duration={100}
                                       onClick={handleOpen}
                              >
                            <GoProject />
                            Projects
                            </Link>
                            </div>
            
                            <div className='nav-link'>
                            <Link
                               to="work"
                                       spy={true}
                                       smooth={true}
                                       offset={-100}
                                       duration={100}
                                       onClick={handleOpen}
                              >
                            <FcManager />
                            Work Experiences
                            </Link>
                            </div>
            
                            <div className='nav-link'>
                            <Link
                               to="contact"
                                       spy={true}
                                       smooth={true}
                                       offset={-100}
                                       duration={100}
                                       onClick={handleOpen}
                              >
                            <FcContacts />
                            Contact
                            </Link>
                            </div>
                            </div>
                    
                  </div>
          </div>
        )}
      </div>
    </>
  );
};

export default MobileNav;