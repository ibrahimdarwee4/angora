"use client";

import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { cartContext } from "@/app/(Context)/_CartContext/CartContextProvider";
import { wishlistContext } from "@/app/(Context)/_WishlistContext/WishlistContextProvider";
import { BallTriangle } from 'react-loader-spinner'

export default function page() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  let {addToCart} =useContext(cartContext)
    let {addToWishlist}=useContext(wishlistContext)

   let [isLoading,setIsLoading] = useState(true)
 
 
 
  async function getSpecificProduct(id) {
    try {
      let response = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      setProduct(response.data.data);
    } catch (error) {
    }finally{
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (!id) return;

    getSpecificProduct(id);

    console.log(product);
  }, []);
  useEffect(() => {
    if (product) console.log("hello product");
  }, [product]);




if(isLoading) {
  return (<div className="flex justify-center items-center h-screen">
        <BallTriangle height={100} width={100} color="#4fa94d" />
      </div>)

}









  return (
    <div>
      <div className="flex my-44 ms-24">
        <div className="image">
          {" "}
          <img
            src={product?.imageCover}
            className="w-full h-[450px]"
            alt={product?.title}
          />
        </div>

        <div className="content text-center p-12 w-full">
          <h1 className="font-bold text-4xl my-3 ">{product?.title}</h1>
          <h2 className="text-gray-700">{product?.description}</h2>
          {product?.priceAfterDiscount ? (
            <div>
              <h2 className="font-bold my-3 line-through">
                Price: {product?.price} EGP
              </h2>{" "}
              <span className="font-bold">{product?.priceAfterDiscount} EGP </span>
            </div>
          ) : (
            <h2 className="font-bold my-3 ">
              Price: {product?.price} EGP
            </h2>
          )}
          <h2 className="font-bold my-3 mt-7">
            Quantity : {product?.quantity}
          </h2>
          <h3 className="font-bold my-3">Rating : {product?.ratingsAverage}</h3>

          <button
          onClick={()=>{addToCart(id)}}
            type="button"
            class="text-green-600 mt-16 cursor-pointer transition-all duration-150 bg-gray-100 border border-green-600 hover:bg-green-600 hover:text-white focus:ring-4 focus:ring-gray-300 font-medium leading-5 rounded-md text-sm px-4 py-2.5 focus:outline-none w-full"
          >
            Add to Cart
          </button>
          <button

          onClick={()=>{addToWishlist(id)}}
            type="button"
            class="text-red-600 mt-5 cursor-pointer transition-all duration-150 bg-gray-100 border border-red-600 hover:bg-red-600 hover:text-white focus:ring-4 focus:ring-gray-300 font-medium leading-5 rounded-md text-sm px-4 py-2.5 focus:outline-none w-full"
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}
