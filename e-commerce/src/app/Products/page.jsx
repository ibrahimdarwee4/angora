"use client"

import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Link from 'next/link';
import { productContext } from '../(Context)/_AuthContext/ProductContextProvider';
import { cartContext } from '../(Context)/_CartContext/CartContextProvider';
import { wishlistContext } from '../(Context)/_WishlistContext/WishlistContextProvider';
import { BallTriangle } from 'react-loader-spinner'

export default function page() {
  
  let [isLoading,setIsLoading] = useState(true)


  let {products , setProducts}= useContext(productContext)

let {addToCart} =  useContext(cartContext)
let{addToWishlist} =useContext(wishlistContext)
async function getProducts() {
   try{
    let response = await axios.get("https://ecommerce.routemisr.com/api/v1/products")
   
  setProducts(response.data.data)
   }catch(error) {
    console.log(error);
    
   }finally{
    setIsLoading(false)
   }
  

}
useEffect (()=>{

getProducts()
} , [])


if(isLoading) {
  return (<div className="flex justify-center items-center h-screen">
        <BallTriangle height={100} width={100} color="#4fa94d" />
      </div>)

}





return <>

<div className="mx-24 mb-7 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {products.map((element) => (
          <div className="bg-blue-700 rounded-lg" key={element._id}>
            {/* 🔗 LINK */}
            <Link className='relative' href={`/productDetails/${element._id}`}>
              <div>
                <img
                  src={element.imageCover}
                  alt={element.title}
                  className="w-full h-full"
                />
              </div>

              <span className="absolute top-0 right-0 bg-blue-700 py-2 text-sm px-0.5 text-white">
                {element.ratingsAverage}{" "}
                <i className="fa-solid fa-star-half-stroke"></i>
              </span>
            </Link>

            {/* CONTENT */}
            <div className="content p-4 flex justify-between align-baseline">
              <div>
                <h3 className="text-yellow-300">
                  {element.category.name}
                </h3>
                <h2 className="text-white my-3">
                  {element.title.split(" ", 2).join(" ")}
                </h2>
              </div>

              {/* ❤️ HEART (FIXED) */}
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
              {element.priceAfterDiscount ? (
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
            <button
              onClick={() => addToCart(element._id)}
              type="button"
              className=" block text-blue-600 bg-gray-100 border border-blue-600
                hover:bg-blue-800 hover:text-white
                focus:ring-4 focus:ring-blue-200
                font-medium leading-5 rounded-md text-sm
                px-4 py-2.5 focus:outline-none cursor-pointer my-1 transition-all duration-100
                w-3/4 mx-auto mb-7 mt-3"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>




</>
}