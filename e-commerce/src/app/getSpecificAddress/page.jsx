"use client";

import React, { useContext, useEffect, useState } from "react";
import { authContext } from "../(Context)/_AuthContext/AuthContextProvider";
import axios from "axios";
import { addressContext } from "../(Context)/_AddressContext/AddressContextProvider";

export default function page() {
  let { getSpecificAddress, specificAddress } = useContext(addressContext);

  useEffect(() => {
    getSpecificAddress(specificAddress._id);
  }, []);

  return (
    <>

        <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 text-center ">
           



      <span
        href="#"
        class="block max-w-sm p-6 mx-auto bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      >
        <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {specificAddress.name}
         </h5>
        <p class="font-normal text-gray-700 dark:text-gray-400">
          {specificAddress.phone}
        </p>
        <p class="font-normal text-gray-700 dark:text-gray-400">
          {specificAddress.city}
        </p>
        <p class="font-normal text-gray-700 dark:text-gray-400">
          {specificAddress.details}
        </p>
      </span>
    



 </div>


</>

  );
}
