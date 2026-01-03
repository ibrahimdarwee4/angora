"use client"


import axios from "axios";
import { useFormik } from "formik";
import React, { useContext } from "react";
import * as YUP from "yup";
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function page() {
  
 let {token} = useContext(authContext)

 

  let validationSchema = YUP.object({
    name: YUP.string()
          .min(3, "Name Minimum 3 Characters")
          .max(15, "Name Maximum 15 Characters")
          .required("Name Is Required"), 
     details:YUP.string()
           .matches(/^(?=.*[A-Za-z0-9])[A-Za-z0-9\s,.\-/#]{5,200}$/)
           .required("Details are required"),
           
       phone:YUP.string()
             .matches(/^01[0125][0-9]{8}$/, "Phone is Incorrect")
             .required("Egyption phone is required"),
             
           city : YUP.string()
                 .matches(
                   /^(?=.*[A-Za-z\u0600-\u06FF])[A-Za-z\u0600-\u06FF .' -]{2,50}$/,
                   "Invalid city"
                 )
                 .required("City is required")  



  })

const router = useRouter()





let formik =    useFormik({
        initialValues:{
            name:"",
            details:"",
            phone:"",
            city:""
        },
          

        validationSchema , 

        onSubmit:function(values) {
         
       axios.post("https://ecommerce.routemisr.com/api/v1/addresses" , values , {headers:{token}})
        .then((res)=>{
            console.log(res);
            toast.success("Address added successfully!")
            router.push("/getUserAddresses")    
            
        }).catch((error)=>{
            console.log(error);
            toast.error("there is an error")
            
        })        


        }


    })
  
  
  
  
  
  
  
  
  
  
  
    return (
    <>
      <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-10  ">
        <form onSubmit={formik.handleSubmit} className="w-3/4 mx-auto" action="">
          <div>
            <label
              for="name"
              class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              {" "}
              Name{" "}
            </label>
            <input
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}  

              type="text"
              id="name"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Name"
              
            />
          </div>

          <div>
            <label
              for="details"
              class="block mb-2 mt-5 text-sm font-medium text-gray-900 dark:text-white"
            >
              Address Details{" "}
            </label>
            <input


                name="details"
              value={formik.values.details}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur} 
              type="text"
              id="details"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Details"
              
            />
          </div>

          <div>
            <label
              for="phone"
              class="block mb-2 mt-5 text-sm font-medium text-gray-900 dark:text-white"
            >
              Phone{" "}
            </label>
            <input

            name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur} 
              type="text"
              id="phone"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Number"
              
            />
          </div>

          <div>
            <label
              for="city"
              class="block mb-2 mt-5 text-sm font-medium text-gray-900 dark:text-white"
            >
              City{" "}
            </label>
            <input
            name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur} 
              type="text"
              id="city"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="City"
              
            />
          </div>




         <button type="submit" class="focus:outline-none mt-10 text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">Submit</button>







        </form>
      </div>
    </>
  );
}
