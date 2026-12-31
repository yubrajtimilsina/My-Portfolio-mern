import React from 'react'
import './Techstack.css'
import { TechstackList } from '../../Utils/TechstackList'

const Techstack = () => {
  return (
    <>
    <div className="container techstack" id="techstack">
          <h2 className="section-title" id="skills-title">Skills</h2>
          <hr />
          <p className="pb-3 text-center">
          Here are some of my key skills and technologies.
          </p>
         
          <div className='row'>
            {TechstackList.map(tech => (
              <div key={tech._id} className='col-md-3'>
                <div className='card m-2'>
                  <div className='caed-content'>
                    <div className='card-body'>
                      <div className='media d-flex justify-content-center'>
                        <div className='alig-self-center'>
                        <tech.icon className='tech-icon'/>
                        </div>
                        <div className='media-body'>
                          <h5>{tech.name}</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
    </>
  )
}

export default Techstack