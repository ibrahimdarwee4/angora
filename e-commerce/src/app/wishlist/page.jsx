"use client"

import React, { useContext, useEffect, useState } from 'react'
import { wishlistContext } from '../(Context)/_WishlistContext/WishlistContextProvider'
import { cartContext } from '../(Context)/_CartContext/CartContextProvider'

export default function page() {
 let {getWishlist ,numOfItems ,products , deleteProduct} =   useContext(wishlistContext)

   let{addToCart }   =useContext(cartContext)
  useEffect(()=>{

  getWishlist()


  },[])
  
  
  
  
  
  
  
  return <>


  <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 ">




<div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">












        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" class="px-16 py-3">
                    <span class="sr-only">Image</span>
                </th>
                <th scope="col" class="px-6 py-3">
                    Product
                </th>
                <th scope="col" class="px-6 py-3">
                     Price
                </th>
                <th scope="col" class="px-6 py-3">
                   Cart Action
                </th>
                <th scope="col" class="px-6 py-3">
                    Action
                </th>
            </tr>
        </thead>












        <tbody>



         {products.map(function(element){
            return (<tr key={element._id} class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td class="p-4">
                    <img src={element.imageCover} class="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch"/>
                </td>
                <td class="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {element.title}
                </td>
                <td class="px-6 py-4">
                   {element.price} EGP
                </td>
                <td class="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                     <span href="#"  onClick={()=>{addToCart(element._id)}}  class="font-medium text-green-600 dark:text-green-500 hover:underline cursor-pointer">Add to Cart</span>
                </td>
                <td class="px-6 py-4">
                    <span href="#" onClick={()=>{deleteProduct(element._id)}}   class="font-medium text-red-600 dark:text-red-500 hover:underline cursor-pointer">Remove</span>
                </td>
            </tr>
            
)
         })}



            







        </tbody>
    </table>
</div>




</div>

  
  </>
}
