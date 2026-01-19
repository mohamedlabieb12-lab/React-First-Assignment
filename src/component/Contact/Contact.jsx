import React from 'react'

export default function Contact() {
  return (
    <div>
      <h1 className='text-uppercase text-center fw-bolder pt-2 mt-3'> conatct section</h1>
       <div className='text-center no position-relative '>

<i className="fa-solid fa-star fs-6  "> </i>
           </div>
<br />
      <form className='w-50 p-3 mx-auto' >
        <input type="text" className='form-control border-0 border-bottom py-3'placeholder='UserName' />
        <br />
        <input type="text" className='form-control border-0 border-bottom py-3'placeholder='UserAge' />
        <br />
        <input type="text" className='form-control border-0 border-bottom py-3'placeholder='UserEmail' />
        <br />
        <input type="text" className='form-control border-0 border-bottom py-3'placeholder='UserPassword' />


<button  className='btn btn-success my-3'>Send Message</button>
      </form>
    </div>
  )
}
