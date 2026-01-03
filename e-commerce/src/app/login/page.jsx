"use client"



import axios from "axios";
import { useFormik, validateYupSchema } from "formik";
import React, { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import * as YUP from 'yup'
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import Link from "next/link";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";

export default function Login() {
  let myauthContext = useContext(authContext)
 
   const router = useRouter();

      useEffect(()=>{
         if(myauthContext.token){
        router.push("/")
       
       }  



      },[myauthContext.token , router])
 
  let validationSchema=YUP.object({

    email:  YUP.string().email("email is in-valid").required("Email Is Required") , 
    password:    YUP.string().matches(/^\w{6,15}$/,"Password is In-Valid").required("Password is Required")



  })


 let loginFormik=  useFormik({
    initialValues : {
      email:"" , 
      password: ""
    }


    , 
    validationSchema

    , 
    onSubmit: function(values) {

    axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", values).then(function(response){
      router.push("/")
          console.log(response)
          myauthContext.setToken(response.data.token)
          const decoded = jwtDecode(response.data.token) ;
          myauthContext.setUserId(decoded.id)
          console.log("decoded token info " , decoded);
          
          console.log(myauthContext.token)
           localStorage.setItem("token" , response.data.token)
           localStorage.setItem("userId" , decoded.id)

      toast.success("Login Successfully!")
    }).catch(function(error){
      console.log(error);
      toast.error("Please Enter Data Correctly !")
    })


    }

  })












  return (
    <>
      <div className="w-3/4 mx-auto my-20">
        <h1 className="my-10 font-bold text-3xl">Login Form</h1>

        <form onSubmit={loginFormik.handleSubmit} >
          <div>
            <label
              for="Email"
              class="block mb-2.5 text-sm font-medium text-heading"
            >
              Email
            </label>
            <input
              name="email"
              value={loginFormik.values.email}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
              type="email"
              id="Email"
              class="bg-gray-50 border-2 mb-2 border-gray-200 text-heading text-sm rounded-lg  focus:border-gray-950 focus:bg-white block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="Email..."
             
            />

          {loginFormik.errors.email && loginFormik.touched.email ? <div class="p-4 mb-4 text-sm text-red-950 rounded-lg bg-red-400" role="alert">
  {loginFormik.errors.email}
</div> : null }





          </div>

          <div>
            <label
              for="password"
              class="block mb-2.5 text-sm font-medium text-heading"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              class="bg-gray-50 border-2 mb-2 border-gray-200 text-heading text-sm rounded-lg  focus:border-gray-950 focus:bg-white block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="Password..."
               name="password"
              value={loginFormik.values.password}
              onChange={loginFormik.handleChange}
              onBlur={loginFormik.handleBlur}
             
            />

             {loginFormik.errors.password && loginFormik.touched.password ? <div class="p-4 mb-4 text-sm text-red-950 rounded-lg bg-red-400" role="alert">
  {loginFormik.errors.password}
</div> : null }
          </div>


<div className="flex justify-between items-baseline">
            <button type="submit" className="bg-white rounded-lg text-blue-500 hover:bg-blue-500 transition-all duration-100 cursor-pointer hover:text-white border-2 border-blue-500 hover:border-white px-9 py-2 mt-7">Login</button>
              
                <Link href="/forgotpassword" className="text-xl font-bold text-blue-500" >Forgot my password</Link>
</div>

        </form>
      </div>


    </>
  );
}
