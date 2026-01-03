"use client";

import { useFormik } from "formik";
import React from "react";
import * as YUP from "yup";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function page() {
  const router = useRouter();

  let validationSchema = YUP.object({
    resetCode: YUP.string()
      .matches(/^\d{6}$/, "Reset Code is In-Correct")
      .required("Verifying Code is Required"),
  });

  let formik = useFormik({
    initialValues: {
      resetCode: "",
    },
    validationSchema,
    onSubmit: function (values) {
      axios
        .post(
          "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
          values
        )
        .then((response) => {
          console.log(response);
   toast.success("Success!")
          router.push("/resetPassword");
        })
        .catch((error) => {
          toast.error("Enter Valid Reset Code!")
          console.log(error);
        });
    },
  });

  return (
    <div>
      <div className="w-3/4 mx-auto">
        <form className="mt-20 mb-10" onSubmit={formik.handleSubmit}>
          <h2 className="font-bold">Enter Your Reset Code</h2>

          <div className="my-5">
            <label
              for="email"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              Enter Reset Code
            </label>
            <input
              name="resetCode"
              value={formik.values.resetCode}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="text"
              id="resetCode"
              className="bg-gray-300 border-2 border-gray-300 text-heading text-sm rounded-lg focus:bg-white focus:border-gray-950 block w-full px-3 py-2.5 shadow-lg placeholder:text-body"
              placeholder="Verify Reset Code"
            />

                {formik.errors.resetCode && formik.touched.resetCode ? <div class="p-4 mb-4 text-sm text-red-950 rounded-lg bg-red-400" role="alert">
  {formik.errors.resetCode}
</div> : null }


          </div>

          <button
            type="submit"
            className="bg-blue-500 px-7 py-1.5 text-white hover:bg-blue-800 mb-6 rounded-lg transition-all duration-100 cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
