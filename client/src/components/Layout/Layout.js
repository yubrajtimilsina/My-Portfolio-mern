import React, {useState} from 'react'
import Home from '../../pages/Home/Home'
import {AiOutlineDoubleLeft, AiOutlineDoubleRight} from 'react-icons/ai'
import "./Layout.css"
import Menus from '../Menus/Menus'

const Layout = () => {
    const [toggle,setToggle] =useState(true)

    //change toggle
    const handleToggle = () =>{
        setToggle((isExpanded) => !isExpanded)
    } 

  return (
    <>
    <div className='sidebar-section'>
        <div className={toggle? 'sidebar-toggle sidebar' : 'sidebar'}>
            <div className='sidebar-toggle-icons'>
                <button
                    className="sidebar-toggle-button"
                    type="button"
                    aria-label={toggle ? "Collapse desktop navigation" : "Expand desktop navigation"}
                    aria-expanded={toggle}
                    onClick={handleToggle}
                >
                    {
                        toggle? (<AiOutlineDoubleLeft size={22} />) : (<AiOutlineDoubleRight size={22} />)
                    }
                </button>
            </div>
            <Menus toggle={toggle} />
        </div>
        <div className='container'>
            <Home />
        </div>
    </div>
    </>
  )
}

export default Layout