import React from 'react';
import './Menus.css';
import { Link } from 'react-scroll';
import ProfilePic from '../../images/yubraj.jpg'; // Adjust the path relative to Menus.js
import { FcHome } from "react-icons/fc";
import { FcAbout } from "react-icons/fc";
import { FcManager } from "react-icons/fc";
import { FcBiotech } from "react-icons/fc";
import { FcReading } from "react-icons/fc";
import { GoProject } from "react-icons/go";
import { FcContacts } from "react-icons/fc";
import Zoom from "react-reveal/Zoom";


const Menus = ({toggle}) => {
  return (
    <>
    {toggle ? (
        <>
        <Zoom>
        <div className='navbar-profile-pic'>
        <img src={ProfilePic} alt='profile pic' />
        
      </div>
      </Zoom>

      
      <div className='nav-items'>
        <div className='nav-item'> 
            <div className='nav-link'>
            <Link
                  to="home"
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={100}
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
                  >
                <FcContacts />
                Contact
                </Link>
                </div>
                </div>
        
      </div>
        </>
    ) : (
        <>
        <div className='nav-items'>
        <div className='nav-item'> 
            <div className='nav-link'>
            <Link
                  to="home"
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={100}
                >
                <FcHome />
                </Link>
                </div>
        <div className='nav-link'>
        <Link
          to="about"
                  spy={true}
                  smooth={true}
                  offset={-100}
                  duration={100}
                  >
                  <FcAbout />

          </Link> 
                </div>
                <div className='nav-link'>
                <Link
                   to="education"
                           spy={true}
                           smooth={true}
                           offset={-100}
                           duration={100}
                  >
                <FcReading />
                </Link>
                </div>

        
         <div className='nav-link'>
         <Link
                   to="techstack"
                           spy={true}
                           smooth={true}
                           offset={-100}
                           duration={100}
                  >
                <FcBiotech />
                </Link>          
                </div>
         
          
         <div className='nav-link'>
         <Link
                   to="projects"
                           spy={true}
                           smooth={true}
                           offset={-100}
                           duration={100}
                  >
                <GoProject />
              
                </Link>
                </div>

                <div className='nav-link'>
                <Link
                   to="work"
                           spy={true}
                           smooth={true}
                           offset={-100}
                           duration={100}
                  >
                <FcManager />
                </Link>
                </div>
                
                <div className='nav-link'>
                <Link
                   to="contact"
                           spy={true}
                           smooth={true}
                           offset={-100}
                           duration={100}
                  >
                <FcContacts />
                </Link>
               
                </div>
                </div>
        
      </div>
        </>
    )}
      
    </>
  );
}

export default Menus;
