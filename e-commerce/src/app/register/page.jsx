"use client";
import toast from "react-hot-toast";

import axios from "axios";
import { useFormik } from "formik";
import React, { useContext } from "react";
import { useRouter } from "next/navigation";
import * as YUP from "yup";
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import { jwtDecode } from "jwt-decode";

export default function page() {
  let myauthContext = useContext(authContext);

  const router = useRouter();

  let regSchema = YUP.object({
    name: YUP.string()
      .min(3, "Name Minimum 3 Characters")
      .max(15, "Name Maximum 15 Characters")
      .required("Name Is Required"),
    email: YUP.string()
      .email("email is in-valid")
      .required("Email Is Required"),

    password: YUP.string()
      .matches(/^\w{6,15}$/, "Password is In-Valid")
      .required("Password is Required"),
    rePassword: YUP.string()
      .oneOf([YUP.ref("password")], "rePassword doesn't match password")
      .required("rePassword is Required"),
    phone: YUP.string()
      .matches(/^01[0125][0-9]{8}$/, "Phone is Incorrect")
      .required("Egyption phone is required"),
  });

  let myFormik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },

    validationSchema: regSchema,

    onSubmit: function (values) {
      axios
        .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
        .then(function (response) {
          myauthContext.setToken(response.data.token);

          const decoded = jwtDecode(response.data.token);

          console.log(myauthContext.token);
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("userId", decoded.id);

          toast.success("Registered Successfully");

          router.push("/");
        })
        .catch(function (error) {
          console.log(error);

          toast.error("Enter data correctly");
        });
    },
  });

  return (
    <>
      <div className="w-3/4 mx-auto mt-5">
        <h2 className="mt-24  mx-auto font-bold text-2xl">
          Registeration Form
        </h2>
        <form className="w-full mx-auto my-4" onSubmit={myFormik.handleSubmit}>
          <div className="mt-7">
            <label
              htmlFor="name"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              Name :
            </label>
            <input
              name="name"
              value={myFormik.values.name}
              onChange={myFormik.handleChange}
              onBlur={myFormik.handleBlur}
              type="text"
              id="name"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-l focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="Name"
            />
            {myFormik.errors.name && myFormik.touched.name ? (
              <div
                className="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span class="font-medium"></span> {myFormik.errors.name}
              </div>
            ) : null}
          </div>
          <div>
            <label
              htmlFor="email"
              className="block mb-2.5 text-sm font-medium text-heading mt-6"
            >
              Email :
            </label>
            <input
              name="email"
              value={myFormik.values.email}
              onChange={myFormik.handleChange}
              onBlur={myFormik.handleBlur}
              type="email"
              id="email"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-l focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="email"
            />
            {myFormik.errors.email && myFormik.touched.email ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span className="font-medium"></span> {myFormik.errors.email}
              </div>
            ) : null}
          </div>
          <div className="mt-7">
            <label
              htmlFor="phone"
              className="block mb-2.5 text-sm font-medium text-heading mt-6"
            >
              Phone
            </label>
            <input
              name="phone"
              value={myFormik.values.phone}
              onChange={myFormik.handleChange}
              onBlur={myFormik.handleBlur}
              type="tel"
              id="phone"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-l focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="phone"
            />
            {myFormik.errors.phone && myFormik.touched.phone ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span class="font-medium"></span> {myFormik.errors.phone}
              </div>
            ) : null}
          </div>
          <div className="mt-7">
            <label
              htmlFor="password"
              className="block mb-2.5 text-sm font-medium text-heading mt-6"
            >
              Password
            </label>
            <input
              name="password"
              value={myFormik.values.password}
              onChange={myFormik.handleChange}
              onBlur={myFormik.handleBlur}
              type="password"
              id="password"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-l focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="password"
            />

            {myFormik.errors.password && myFormik.touched.password ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span class="font-medium"></span> {myFormik.errors.password}
              </div>
            ) : null}
          </div>
          <div className="mt-7">
            <label
              htmlFor="rePassword"
              className="block mb-2.5 text-sm font-medium mt-6 text-heading"
            >
              rePassword
            </label>
            <input
              name="rePassword"
              value={myFormik.values.rePassword}
              onChange={myFormik.handleChange}
              onBlur={myFormik.handleBlur}
              type="password"
              id="rePassword"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              placeholder="rePassword"
            />
            {myFormik.errors.rePassword && myFormik.touched.rePassword ? (
              <div
                class="p-3 mb-4 mt-1 text-sm text-red-800 rounded-xl bg-red-300"
                role="alert"
              >
                <span class="font-medium"></span> {myFormik.errors.rePassword}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="text-fg-brand bg-neutral-primary mb-20 border mt-3.5 transition-all duration-150 border-blue-500 hover:bg-blue-500 hover:text-white focus:ring-4 focus:ring-brand-subtle font-medium leading-5 rounded-xl text-sm px-4 py-2.5 focus:outline-none"
          >
            Register
          </button>
        </form>
      </div>
    </>
  );
}
