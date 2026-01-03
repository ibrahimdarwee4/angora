"use client";

import React, { useContext, useState } from "react";
import { cartContext } from "../(Context)/_CartContext/CartContextProvider";
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import { useFormik } from "formik";
import * as YUP from "yup";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function page() {
  let { cartId } = useContext(cartContext);
  let { token } = useContext(authContext);
  const router = useRouter();
   const[paymentFlag,setPaymentFlag] = useState(false)  




  let validationSchema = YUP.object({
    details: YUP.string()
      .matches(/^(?=.*[A-Za-z0-9])[A-Za-z0-9\s,.\-/#]{5,200}$/)
      .required("Details are required"),
    phone: YUP.string()
      .matches(/^01[0125][0-9]{8}$/, "Phone is Incorrect")
      .required("Egyption phone is required"),
    city: YUP.string()
      .matches(
        /^(?=.*[A-Za-z\u0600-\u06FF])[A-Za-z\u0600-\u06FF .' -]{2,50}$/,
        "Invalid city"
      )
      .required("City is required"),
  });

  function cashPayment(values) {
    axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        { shippingAddress: values },
        { headers: { token } }
      )
      .then((response) => {
        console.log(response);
        router.push("/");
        toast.success("Order Paid in Cash!");
      })
      .catch((error) => {
        console.log(error);
        toast.error("There is an error ");
      });
  }

  function onlinePayment(values) {
    axios.post(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
      { shippingAddress: values },
      { headers: { token } }
    ).then((response)=>{
        console.log(response);
        window.open(response.data.session.url)
        router.push("/")
        toast.success("Success")
        
    }).catch((error)=>{
        console.log(error);
        toast.error("Error")
        router.push("/payment")
    })
  }


  function paymentType (values){

    if(paymentFlag==true){
        cashPayment(values)
    }else{
        onlinePayment(values)
    }


  }




  let formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema,
    onSubmit: paymentType,
  });

  return (
    <>
      <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 ">
        <form className="w-3/4 mx-auto" onSubmit={formik.handleSubmit}>
          <div>
            <label
              htmlFor="addressDetails"
              className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
            >
              Address Details
            </label>
            <input
              name="details"
              value={formik.values.details}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="text"
              id="addressDetails"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Details..."
            />

            {formik.errors.details && formik.touched.details ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span className="font-medium"></span> {formik.errors.details}
              </div>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block mb-2 text-lg font-bold text-gray-900 mt-8 dark:text-white"
            >
              Phone Number
            </label>
            <input
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="tel"
              id="phone"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Phone..."
            />
            {formik.errors.phone && formik.touched.phone ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span className="font-medium"></span> {formik.errors.phone}
              </div>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="city"
              className="block mb-2 text-lg font-bold text-gray-900 mt-8 dark:text-white"
            >
              City
            </label>
            <input
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="text"
              id="city"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-green-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="City..."
            />
            {formik.errors.city && formik.touched.city ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span className="font-medium"></span> {formik.errors.city}
              </div>
            ) : null}
          </div>

          <button
          onClick={()=>{setPaymentFlag(true)}}
            type=""
            class="text-white mt-6 cursor-pointer bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          >
            Cash Payment
          </button>

          <button
          onClick={()=>{setPaymentFlag(false)}}
            type="submit"
            class="text-white mt-6 cursor-pointer bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          >
            Online Payment
          </button>
        </form>
      </div>
    </>
  );
}
