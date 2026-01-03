'use client'

import axios from 'axios'
import { useFormik } from 'formik'
import { useRouter } from 'next/navigation'
import toast from "react-hot-toast";

import React from 'react'
import * as YUP from 'yup'


export default function page() {
 
    const router = useRouter();
    
let validationSchema = YUP.object ({
    email:YUP.string().email("email is in-valid").required("Email Is Required")
})

let formik  =     useFormik({
        initialValues:{
            email:""
        },
        validationSchema , 
        onSubmit:function(values){

            axios.post("https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords", values).then((response)=> {


                console.log(response) ; 
                           router.push("/resetcode")

                       toast.success("Code Sent to Your Email !")

            }).catch ((error)=>{


                console.log(error);
                toast.error("Enter Your Email Correctly!")



            })




        }



    })
 
 
 
 
    return (
    <div>
      

        <div className="w-3/4 mx-auto"  >

            <form className='mt-20 mb-10'  onSubmit={formik.handleSubmit} >

                <h2 className='font-bold'>Enter Your Email and Recieve Reset Code</h2>

                 <div className='my-5'>
            <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Email Address</label>
            <input
            name='email'
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            
            
            type="email" id="email" class="bg-gray-300 border-2 border-gray-300 text-heading text-sm rounded-lg focus:bg-white focus:border-gray-950 block w-full px-3 py-2.5 shadow-lg placeholder:text-body" placeholder="Email Address"  />
        </div>

 <button type='submit' className='bg-blue-500 px-7 py-1.5 text-white hover:bg-blue-800 mb-6 rounded-lg transition-all duration-100 cursor-pointer'>Send Code</button>

            </form>


           


        </div>



    </div>
  )
}
