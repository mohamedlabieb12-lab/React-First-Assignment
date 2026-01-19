import React from 'react'

import pic1 from '../img/imgi_1_poert1.png'
import pic2 from '../img/imgi_2_port2.png'
import pic3 from '../img/imgi_3_port3.png'

export default function Portfolio() {
  return (
    <div>
    <h1 className='text-uppercase text-center fw-bolder p-3 ' >portfolio component</h1>
     <div className='text-center no position-relative '>

<i className="fa-solid fa-star fs-6  "> </i>
           </div>
           <br />
    <div className='container'>
    <div className='row g-4'>
    <div className='col-4 '>
    <img src={pic1} alt="" />
    </div>
    <div className='col-4 '>
    <img src={pic2} alt="" />
    </div>
    <div className='col-4 '>
    <img src={pic3} alt="" />
    </div>
    <div className='col-4 '>
    <img src={pic1} alt="" />
    </div> 
    <div className='col-4 '>
    <img src={pic2} alt="" />
    </div>
    <div className='col-4 '>
    <img src={pic3} alt="" />
    </div>
    </div>
    </div>
    </div>
  )
}
