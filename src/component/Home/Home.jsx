import React from 'react'

import pic from '../img/avataaars.svg'

export default function Home() {
  return (
    <div id='body' className=' align-content-center'>
       <img id='avatar' src={pic}  alt="" />
     <h1 className='text-uppercase text-center text-white p-4 fw-bold'> start Framework</h1>
     
           <div className='text-center ok position-relative '>

<i className="fa-solid fa-star fs-6 text-white "> </i>
           </div>
     
      

     <h3 className=' text-center text-white fs-6 p-4'>Graphic Artist - Web Designer - Illustrator</h3>
    </div>
  )
}
