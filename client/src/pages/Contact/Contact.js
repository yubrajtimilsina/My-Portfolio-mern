import React, { useState } from 'react';
import { BsFacebook, BsGithub, BsLinkedin } from "react-icons/bs";
import './Contact.css';
import { SiGmail } from "react-icons/si";

const Contact = () => {
  // State to hold form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    msg: ''
  });

  // Handle form data changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload on submit
    
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      if (result.success) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', msg: '' }); // Reset form after successful submission
      } else {
        alert('There was an issue sending the message.');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div className="contact" id="contact">
      <div className="card card0 border-0">
        <div className="row">
          <div className="col-md-6 col-lg-6 col-xl-6 col-sm-12">
            <div className="card1">
              <div className="row border-line">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHm-Kx8evSh5TtVuwdRpJ8M9QsfaM2I8sBzQ&s"
                  alt="contact"
                  className="image"
                />
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className='card2 d-flex card border-0 px-4 py-5'>
              <div className='row'>
                <h6>
                  Contact With 
                  <a href="https://github.com/yubrajtimilsina" target="_blank" rel="noopener noreferrer">
                    <BsGithub color='black' size={31} className='ms-2' />
                  </a>
                  <a href="https://www.linkedin.com/in/yubraj-timilsina-7839352b4/" target="_blank" rel="noopener noreferrer">
                    <BsLinkedin color='blue' size={31} className='ms-2' />
                  </a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                    <BsFacebook color='blue' size={31} className='ms-2' />
                  </a>
                  <a href="mailto:yubrajtimilsina32@gmail.com" target="_blank" rel="noopener noreferrer">
                    <SiGmail color='purple' size={31} className='ms-2' />
                  </a>
                </h6>
              </div>
              <div className="row px-3 mb-4">
                <div className="line" />
                <small className="or text-center">OR</small>
                <div className="line" />
              </div>
              <form onSubmit={handleSubmit}>
                <div className="row px-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mb-3"
                  />
                </div>
                <div className="row px-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mb-3"
                  />
                </div>
                <div className="row px-3">
                  <textarea
                    name="msg"
                    placeholder="Write your Message"
                    value={formData.msg}
                    onChange={handleInputChange}
                    className="mb-3"
                  />
                </div>
                <div className="row px-3">
                  <button className='button' type='submit'>SEND MESSAGE</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
