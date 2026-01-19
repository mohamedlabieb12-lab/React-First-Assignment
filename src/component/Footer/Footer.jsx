import React from 'react'

export default function Footer() {
  return (
    <div className='  align-content-end'>
    
   <ul id='nav' className=' d-flex gap-5 list-unstyled justify-content-evenly p-5 m-0 text-white '>

<li >
    <h3 >LOCATION</h3>
    <h5>2215 John Daniel Drive</h5>
    <h5>Clark, MO 65243</h5>
</li>
<li className='justify-content-center'>
    <h3>AROUND THE WEB</h3>
    <h5 className='text-center'>
         <i className="fa-brands fa-facebook"></i>
         <i className="fa-brands fa-twitter"></i>
         <i className="fa-brands fa-linkedin"></i>
         <i className="fa-solid fa-globe"></i>

    </h5>
</li>
<li>
    <h3>ABOUT FREELANCER</h3>
    <p>Freelance is a free to use, licensed Bootstrap </p>
    <p>  theme created by Route </p>
</li>




   </ul>
   <>
   <p id='foot' className='text-white text-center m-0 p-4 '>Copyright © Your Website 2021</p>
   </>
    </div>
  )
}
