"use client";

import axios from "axios";
import { useFormik } from "formik";
import React, { useContext } from "react";
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import * as YUP from "yup";
import toast from "react-hot-toast";

export default function page() {
  let myauthContext = useContext(authContext);

  let validationSchema = YUP.object({
    name: YUP.string()
      .min(3, "Name Minimum 3 Characters")
      .max(15, "Name Maximum 15 Characters")
      .required("Name Is Required"),
    email: YUP.string()
      .email("email is in-valid")
      .required("Email Is Required"),
    phone: YUP.string()
      .matches(/^01[0125][0-9]{8}$/, "Phone is Incorrect")
      .required("Egyption phone is required"),
  });

  let formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: ""
    },
    validationSchema,
    onSubmit: function (values) {
      axios
        .put(
          "https://ecommerce.routemisr.com/api/v1/users/updateMe/",
           values,
          { headers: { token: myauthContext.token } },
         
        )
        .then((response) => {

 console.log(response);

    toast.success("Data updated successfully!")

          
        })
        .catch((error) => {
           console.log(error);
         toast.error("Error ! You should update all your data with new values!")

         
        });
    },
  });

  return (
    <div>
      <form
        className="w-3/4 mx-auto mt-24 mb-24"
        onSubmit={formik.handleSubmit}
      >
        <div className="">
          <label
            for="name"
            class="block mb-2.5  font-bold text-2xl text-heading"
          >
            Update your name
          </label>
          <input
            type="text"
            id="name"
            class="bg-gray-200 border-2 text-heading text-sm rounded-lg focus:bg-gray-50 focus:border-gray-100 block w-full px-3 py-2.5 shadow-xl placeholder:text-body"
            placeholder="New Name..."
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.errors.name && formik.touched.name ? (
            <div
              className="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
              role="alert"
            >
              <span class="font-medium"></span> {formik.errors.name}
            </div>
          ) : null}
        </div>

        <div className="">
          <label
            for="email"
            class="block mb-2.5 mt-5 font-bold text-2xl text-heading"
          >
            Update your email
          </label>
          <input
            type="email"
            id="email"
            class="bg-gray-200 border-2 text-heading text-sm rounded-lg focus:bg-gray-50 focus:border-gray-100 block w-full px-3 py-2.5 shadow-xl placeholder:text-body"
            placeholder="New Email..."
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.errors.email && formik.touched.email ? (
            <div
              className="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
              role="alert"
            >
              <span class="font-medium"></span> {formik.errors.email}
            </div>
          ) : null}
        </div>

        <div className="">
          <label
            for="phone"
            class="block mb-2.5 mt-5 font-bold text-2xl text-heading"
          >
            Update your phone
          </label>
          <input
            type="tel"
            id="phone"
            class="bg-gray-200 border-2 text-heading text-sm rounded-lg focus:bg-gray-50 focus:border-gray-100 block w-full px-3 py-2.5 shadow-xl placeholder:text-body"
            placeholder="New phone..."
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.errors.phone && formik.touched.phone ? (
            <div
              className="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
              role="alert"
            >
              <span class="font-medium"></span> {formik.errors.phone}
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          class="text-white bg-blue-500 box-border border border-transparent hover:bg-blue-600 focus:ring-4 focus:ring-brand-medium shadow-xl font-medium leading-5 rounded-lg text-md px-4 py-2.5 focus:outline-none my-2 cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
