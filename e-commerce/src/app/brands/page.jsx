"use client";

import axios from "axios";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { brandsContext } from "../(Context)/_BrandsContext/BrandsContextProvider";
import { BallTriangle } from 'react-loader-spinner'

export default function page() {

const [loading,setLoading]=useState(false)

  const [brands, setBrands] = useState([]);
    let {getSpecificBrand}= useContext(brandsContext)
  async function getBrands() {
    try {
      setLoading(true)
      let response = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands"
      );
      setBrands(response.data.data);

      console.log(response);
    } catch (error) {
      console.log(error);
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    getBrands();
  }, []);

  return (
    <>


    {loading? <div className=" h-screen w-full flex justify-center items-center "> <BallTriangle
height={100}
width={100}
radius={5}
color="#4fa94d"
ariaLabel="ball-triangle-loading"
wrapperStyle={{}}
wrapperClass=""
visible={true}
/></div>
:  <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-44 ">
        <div className="grid grid-cols-4">
        
        
        
          <Link
            href=""
            className="block max-w-sm p-6 bg-white  rounded-lg  hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-blue-600 dark:text-white">
              Our Brands
            </h5>
            <p className="font-normal text-gray-400 dark:text-gray-400">
              You can see our brands and each brand includes the products in it.
            </p>
          </Link>




           

        {brands.map(function (element){

            return (
        <div key={element._id} class="max-w-sm bg-white  rounded-lg dark:bg-gray-800 dark:border-gray-700">
        <Link  
         onClick={()=>{ getSpecificBrand(element._id)}}
        
        
        href={`/brands/${element._id}`}>
         <img class="rounded-t-lg w-full" src={element.image} alt={element.name} />
        </Link>


        <div class="p-5 text-center">
        <Link href={`/brands/${element._id}`}>
            <h5 class="mb-2 text-2xl font-bold text-blue-800 tracking-tight  dark:text-white">{element.name}</h5>
        </Link>
       
        </div>
         </div>






            )



        })}













        </div>
      </div> }
      <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-44 ">
        <div className="grid grid-cols-4">
        
        
        
          <Link
            href=""
            className="block max-w-sm p-6 bg-white  rounded-lg  hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-blue-600 dark:text-white">
              Our Brands
            </h5>
            <p className="font-normal text-gray-400 dark:text-gray-400">
              You can see our brands and each brand includes the products in it.
            </p>
          </Link>




           

        {brands.map(function (element){

            return (
        <div key={element._id} class="max-w-sm bg-white  rounded-lg dark:bg-gray-800 dark:border-gray-700">
        <Link  
         onClick={()=>{ getSpecificBrand(element._id)}}
        
        
        href={`/brands/${element._id}`}>
         <img class="rounded-t-lg w-full" src={element.image} alt={element.name} />
        </Link>


        <div class="p-5 text-center">
        <Link href={`/brands/${element._id}`}>
            <h5 class="mb-2 text-2xl font-bold text-blue-800 tracking-tight  dark:text-white">{element.name}</h5>
        </Link>
       
        </div>
         </div>






            )



        })}













        </div>
      </div>
    </>
  );
}
