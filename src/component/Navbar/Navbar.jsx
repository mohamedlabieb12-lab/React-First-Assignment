import React from 'react'
import {  NavLink } from 'react-router-dom'
import About from './../About/About';
import Portfolio from './../PortFolio/Portfolio';
import Contact from './../Contact/Contact';
import Home from './../Home/Home';

export default function Navbar() {
  return (
    <div id='nav' className='navbars p-4 d-flex justify-content-between align-content-center '>
  <ul className='d-flex list-unstyled  align-align-items-end justify-content-start ' >
    <li  ><NavLink className=' text-decoration-none text-white fs-2 fw-bolder' to="Home">START FRAMEWORK</NavLink></li>
    </ul>    
<ul className='d-flex list-unstyled gap-5 justify-content-end mt-2 mx-3'>
    <li ><NavLink className='  text-decoration-none text-white fs-5 fw-bold' to="About">ABOUT</NavLink>  </li>
    <li ><NavLink className='  text-decoration-none text-white fs-5 fw-bold' to="Portfolio">PORTFOLIO</NavLink></li>
    <li ><NavLink className='  text-decoration-none text-white fs-5 fw-bold' to="Contact">CONTACT</NavLink> </li>

</ul>

    </div>
  )
}
