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
  Enthusiastic CSIT student and aspiring web developer with a strong foundation in front-end and back-end technologies like React, Node.js, and MongoDB. Passionate about learning new technologies and applying my skills to build dynamic, user-friendly web applications.
</p>



            </div>
        </div>
    </div>
    </>
  )
}

export default About