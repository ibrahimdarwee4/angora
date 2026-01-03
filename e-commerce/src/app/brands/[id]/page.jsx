"use client";

import { productContext } from "@/app/(Context)/_AuthContext/ProductContextProvider";
import { brandsContext } from "@/app/(Context)/_BrandsContext/BrandsContextProvider";
import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import { BallTriangle } from 'react-loader-spinner'

export default function page() {
  let { id } = useParams();
  let { products } = useContext(productContext);
  let { getSpecificBrand , brand } = useContext(brandsContext);
  const[filteredProducts , setFilteredProducts] = useState([])
const [loading,setLoading]=useState(false)

  function filterBrand (){
     
   let newProducts =  products.filter(function(element){

        return element.brand.name == brand.name
    })
       
    setFilteredProducts(newProducts)
    console.log(newProducts);
    
  }

  useEffect(() => {
          setLoading(true)

    getSpecificBrand(id);
          setLoading(false)

  }, [id ]);

useEffect(()=> {
 filterBrand()
},[brand , products])

  
  return (
    <>










      <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-32 ">










        

<div class="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 mx-auto ">
 
    <Link href="#">
        <img class="rounded-t-lg" src={brand?.image} alt={brand?.name} />
    </Link>


    <div class="p-5 ">

        <Link href="#">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{brand?.name}</h5>
        </Link>
        
    </div>
</div>






<div className="grid grid-cols-3 gap-4 my-16">








{filteredProducts?.map (function(element){

    return (
         <div className="bg-blue-700 rounded-lg" key={element._id}>
            {/* 🔗 LINK */}
            <Link className="relative" href={`/productDetails/${element._id}`}>
              <div>
                <img
                  src={element?.imageCover}
                  alt={element?.title}
                  className="w-full h-full"
                />
              </div>

              <span className="absolute right-0 top-0  bg-blue-700 py-2 text-sm px-0.5 text-white">
                {element?.ratingsAverage}{" "}
                <i className="fa-solid fa-star-half-stroke"></i>
              </span>
            </Link>

            {/* CONTENT */}
            <div className="content p-4 flex justify-between align-baseline">
              <div>
                <h3 className="text-yellow-300">
                  {element?.category?.name}
                </h3>
                <h2 className="text-white my-3">
                  {element?.title.split(" ", 2).join(" ")}
                </h2>
              </div>

              
              <i
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToWishlist(element._id);
                }}
                className="fa-solid fa-heart text-white cursor-pointer hover:text-red-500 transition"
              ></i>
            </div>

            {/* PRICE */}
            <div>
              {element?.priceAfterDiscount ? (
                <div className="px-3 flex justify-between">
                  <h3 className="text-white line-through">
                    {element.price} EGP
                  </h3>
                  <span className="text-green-300">
                    {element.priceAfterDiscount} EGP
                  </span>
                </div>
              ) : (
                <h3 className="text-white px-3">
                  {element.price} EGP
                </h3>
              )}
            </div>

            {/* ADD TO CART */}
            <div className=" w-full">
                <button
              onClick={() => addToCart(element._id)}
              type="button"
              className="text-blue-600 block bg-gray-100 border border-blue-600
                hover:bg-blue-800 hover:text-white
                focus:ring-4 focus:ring-blue-200
                font-medium leading-5 rounded-md text-sm
                px-4 py-2.5 focus:outline-none cursor-pointer my-1 transition-all duration-100
                w-3/4  mx-auto mb-7 mt-3"
            >
              Add to Cart
            </button>
            </div>


          </div>
    )


})}














</div>



















      </div>
    </>
  );
}
