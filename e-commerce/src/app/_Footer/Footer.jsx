import React from 'react'
export default function Footer() {
  return (
    <div className='  w-full relative bottom-0 right-0 left-0 '>
      <div className='bg-gray-200 p-10'>

        <h1 className='font-bold text-4xl'>Get the FreshCart App</h1>
        <p>We will send you a link, open it on your phone to download the app</p>


        <div className='flex justify-between my-5'>
            <input type="email" className='w-3/4 border-0 rounded-xl bg-white shadow-4xl p-1 ' placeholder='Email...' />
            <button className='bg-green-700 text-white px-30 rounded-xl shadow-2xl hover:bg-green-400 transition-all duration-100 py-1'>Share App Link</button>
 
        </div>
          
          <hr />


                <div className='flex  justify-between'>


                <div className='flex items-baseline my-7'>
                 <p className='text-purple-950 mr-4' >Payment partners </p> 
                 <i class="fa-brands fa-paypal mx-3"></i>
                 <i class="fa-brands fa-amazon-pay mx-1"></i>
                </div>


                 <div className='flex items-baseline'>
                    <p className=' relative bottom-13 font-bold'>Get Deliveries with Fresh Cart</p>
                    <i className="fa-brands fa-app-store text-8xl mt-16 mx-8"></i>
                    <i className="fa-brands fa-google-play text-8xl mt-16"></i>
                 </div>



                </div>


      </div>
    </div>
  )
}
