'use client'
import axios from "axios";
import { useFormik } from "formik";
import React from "react";
import * as YUP from "yup";

export default function page() {


     let validationSchema = YUP.object({

        email: YUP.string().email("email is in-valid").required("Email Is Required"), 
        newPassword: YUP.string().matches(/^\w{6,15}$/,"Password is In-Valid").required("Password is Required")


     })


let formik =    useFormik({
        initialValues: {
            email:"" , 
            newPassword:""
        }

        ,
        validationSchema 
        ,

        onSubmit:function(values) {
            axios.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword" , values).then(function(response){


                console.log(response)



            }).catch(function(error){



                console.log(error);
                


            })
        }


    })











  return (
    <div>
      <div className="my-24 w-3/4 mx-auto">
        <form action=""  onSubmit={formik.handleSubmit} >
          <label htmlFor="email" className="font-bold text-xl">
            Enter Your Email
          </label>
          <input
            type="email"
            className="border-2 border-gray-400 mt-2 mb-5 px-1.5 rounded-lg py-2.5 bg-gray-100 w-full"
            placeholder="Email Address..."
            
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            id="email"
          />

          <label htmlFor="newPassword" className="font-bold text-xl" >Enter Your New Password</label>
           <input
            type="password"
            className="border-2 border-gray-400 mt-2 mb-5 px-1.5 rounded-lg py-2.5 bg-gray-100 w-full"
            placeholder="New Password..."
            
            name="newPassword"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            id="newPassword"
          />

            <button type="submit"  className="bg-blue-700 text-white shadow-2xl py-2 px-4 rounded-lg hover:bg-blue-500 cursor-pointer transition-all duration-150 "   >Submit New Password</button>



                  </form>
      </div>
    </div>
  );
}
