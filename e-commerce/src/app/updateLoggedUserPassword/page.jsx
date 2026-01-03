'use client'
import axios from "axios";
import { useFormik } from "formik";
import React, { useContext } from "react";
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import * as YUP from "yup";


export default function page() {
   
    let myauthContext = useContext(authContext)

    let validationSchema = YUP.object({

       currentPassword: YUP.string().matches(/^\w{6,15}$/,"Password is In-Valid").required("Current Password is Required") ,
        password:YUP.string().matches(/^\w{6,15}$/,"Password is In-Valid").required("New Password is Required") ,
        rePassword:YUP.string().oneOf([YUP.ref("password")] , "rePassword doesn't match password").required("rePassword is Required")


    })

        

 let formik=   useFormik({
        initialValues:{
            currentPassword: "",
            password:"",
            rePassword:""
        },
        validationSchema , 
        onSubmit:function (values) {

         axios.put("https://ecommerce.routemisr.com/api/v1/users/changeMyPassword" , {headers:{token:myauthContext.token }} , values)
         .then((response)=> {


                console.log(response);
                


         })
         .catch((error)=> {





            console.log(error);
            





         })




            
        }
    })















    return (
    <div>
      <div className="my-24 w-3/4 mx-auto ">
        <form onSubmit={formik.handleSubmit}>
          <label className="font-bold text-2xl" htmlFor="currentPassword">
            Enter Your Current Password
          </label>
          <input
          name="currentPassword"
          value={formik.values.currentPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
            type="password"
            id="currentPassword"
            className="border-2 mt-2 mb-5 border-gray-300 bg-gray-100 w-full px-3 py-3.5 focus:border-gray-500 focus:bg-white rounded-lg"
            placeholder="Current Password"
          />

              <label className="font-bold text-2xl" htmlFor="Password">
            Enter Your New Password
          </label>
          <input

          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
            type="password"
            id="Password"
            className="border-2 mb-5 mt-2 border-gray-300 bg-gray-100 w-full px-3 py-3.5 focus:border-gray-500 focus:bg-white rounded-lg"
            placeholder="New Password"
          />






          <label className=" font-bold text-2xl" htmlFor="rePassword">
            Verify Your New Password
          </label>
          <input
          name="rePassword"
          value={formik.values.rePassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
            type="password"
            id="rePassword"
            className="border-2 mt-2 border-gray-300 bg-gray-100 w-full px-3 py-3.5 focus:border-gray-500 focus:bg-white rounded-lg"
            placeholder="Verify Password"
          />




          <button  className="bg-blue-800 text-2xl text-white px-5 py-1.5 cursor-pointer hover:bg-blue-300 transition-all duration-150 my-3 rounded-xl"   type="submit">Submit new password</button>






        </form>










      </div>
    </div>
  );
}
