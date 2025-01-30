import React from 'react'
import './About.css'
import ProfilePic from '../../images/yubraj.jpg';

const About = () => {
  return (
    <>
    <div className='about' id='about'>
        <div className='row'>
            <div className='col-md-6 col-xl-6 col-lg-6 col-xs-12 about-img'>
                <img src={ProfilePic} alt='profile pic' />
            </div>
            <div className='col-md-6 col-xl-6 col-lg-6 col-xs-12 about-content'>
                <h1>About me</h1>
                <p>
  I am a passionate and dedicated BSc CSIT student currently in the 6th semester 
  at Tribhuvan University. With a strong enthusiasm for technology and problem-solving, 
  I have developed skills in programming languages like C and C++, web development 
  technologies such as HTML, CSS, JavaScript, PHP, and the MERN stack, and database 
  management systems including SQL, MySQL, and PostgreSQL. My creativity extends to 
  graphic and UI/UX design.

  I have worked on projects such as a food ordering app in Figma, a coffee shop website 
  using HTML, CSS, and PHP, and a MERN stack-based e-commerce project called Digital Dokan. 
  My academic achievements include certifications in React.js, JavaScript, and graphic/web 
  design. Based in Pokhara, Nepal, I am an effective team player eager to make a meaningful 
  impact in the field of technology.
</p>



            </div>
        </div>
    </div>
    </>
  )
}

export default About