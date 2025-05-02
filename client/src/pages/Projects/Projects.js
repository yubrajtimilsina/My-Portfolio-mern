import React from "react";
import './Projects.css'
import Book from '../../images/book.png';

const Projects = () => {
    return (
     <>
     <div className="continer project" id="projects">
        <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
         PROJECTS
        </h2>
        <hr />
        <p className="pb-3 text-center">
        I have developed Digital Dokan, a MERN stack-based e-commerce platform similar to Daraz, featuring user authentication, product search, and payment gateway integration. Additionally, I built a Coffee Shop Website using HTML, CSS, and PHP, offering a responsive design with an online order form and menu display. I also designed a Food Ordering App prototype in Figma. Recently, I developed a Book Store app with MERN stack and Khalti/COD payment integration.
        </p>
        {/* Card design */}
        <div className="row" id="ads">
            <div className="col-md-4">
              <div className="card rounded">
                <div className="card-image">
                  <span className="card-notify-badge">Full stack</span>
                   <img src="https://static.vecteezy.com/system/resources/previews/012/335/181/non_2x/mobile-shopping-concept-a-man-and-a-woman-buy-things-in-the-online-store-through-a-big-smartphone-e-commerce-and-online-shopping-illustration-in-flat-style-vector.jpg" alt="Project1" />
                  </div>
                  <div className="card-image-overly m-auto mt-3">
                  <span className="card-detail-badge">Node</span>
                  <span className="card-detail-badge">Express</span>
                  <span className="card-detail-badge">react</span>
                  <span className="card-detail-badge">Mongodb</span>
                </div>
                <div className="card-body text-center">
                  <div className="ad-title m-auto">
                    <h5 className="text-uppercase">
                       Shopping Website
                    </h5>
                  </div>
                  <a className="ad-btn" href="#"> 
                    View
                  </a>
               </div>
              </div>
             </div>
             <div className="col-md-4">
              <div className="card rounded">
                <div className="card-image">
                  <span className="card-notify-badge">Full stack</span>
                   <img src="https://cdn.pixabay.com/photo/2023/08/30/17/29/ai-generated-8223836_640.jpg" alt="Project1" />
                  </div>
                  <div className="card-image-overly m-auto mt-3">
                  <span className="card-detail-badge">HTML</span>
                  <span className="card-detail-badge">CSS</span>
                  <span className="card-detail-badge">JavaScript</span>
                  <span className="card-detail-badge">Php</span>
                </div>
                <div className="card-body text-center">
                  <div className="ad-title m-auto">
                    <h5 className="text-uppercase">
                       Coffee Shop Website
                    </h5>
                  </div>
                  <a 
  className="ad-btn" 
  href="https://github.com/yubrajtimilsina/Coffeeshop" 
  target="_blank" 
  rel="noopener noreferrer"
>
  View
</a>

               </div>
              </div>
             </div>
             <div className="col-md-4">
              <div className="card rounded">
                <div className="card-image">
                  <span className="card-notify-badge">UI/UX</span>
                   <img src="https://i.pinimg.com/736x/40/25/26/4025261b4df426168b8da38093b83a66.jpg" alt="Project1" />
                  </div>
                  <div className="card-image-overly m-auto mt-3">
                  <span className="card-detail-badge">Figma</span>
                  
                </div>
                <div className="card-body text-center">
                  <div className="ad-title m-auto">
                    <h5 className="text-uppercase">
                       Food Ordering App
                    </h5>
                  </div>
                  <a 
  className="ad-btn" 
  href="https://www.figma.com/proto/WH26piQd9T4TVqVTjUScb0/Portfolio?page-id=137%3A2&type=design&node-id=141-3&viewport=536%2C375%2C1&t=rAtqKAJQECUcaL0Y-1&scaling=scale-down&starting-point-node-id=141%3A3" 
  target="_blank" 
  rel="noopener noreferrer"
>
  View
</a>

               </div>
              </div>
             </div>

             <div className="col-md-4">
  <div className="card rounded">
    <div className="card-image">
      <span className="card-notify-badge">Full stack</span>
      <a 
        href="https://poetic-pie-463729.netlify.app/" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <img 
          src={Book}
          alt="Book Store" 
          style={{ width: "100%", height: "200px", objectFit: "cover" }}
        />
      </a>
    </div>
    <div className="card-image-overly m-auto mt-3">
      <span className="card-detail-badge">React</span>
      <span className="card-detail-badge">Node</span>
      <span className="card-detail-badge">Express</span>
      <span className="card-detail-badge">MongoDB</span>
    </div>
    <div className="card-body text-center">
      <div className="ad-title m-auto">
        <h5 className="text-uppercase">Book Store</h5>
      </div>
      <a 
        className="ad-btn" 
        href="https://github.com/yubrajtimilsina/bookstore" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        View
      </a>
    </div>
  </div>
</div>


         </div>
         </div>
     </>
    )
}

export default Projects