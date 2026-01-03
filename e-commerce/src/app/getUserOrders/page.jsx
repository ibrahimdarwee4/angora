"use client"

import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { authContext } from '../(Context)/_AuthContext/AuthContextProvider'

export default function page() {
  
  
let {userId}  = useContext(authContext)
 const[orders,setOrders]  =  useState([])
  
  async function getOrders (){


    try{

   let response = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`)
     console.log(response);
     
       setOrders(response.data)
    }catch(error){

        console.log(error);
        
    }
    


   }


   useEffect(()=>{
    if(userId){
        getOrders()
    }

   },[userId])
  
  
  
  
  
  
  
  return <>

  
  <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 ">






<div class="relative overflow-x-auto">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" class="px-6 py-3">
                    Date
                </th>
                <th scope="col" class="px-6 py-3">
                    Id
                </th>
               
                <th scope="col" class="px-6 py-3">
                  Total Price
                </th>
            </tr>
        </thead>
        <tbody>







           {orders.map((element)=> <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {element.createdAt}
                </th>
                <td class="px-6 py-4">
                    {element.id}
                </td>
                
                <td class="px-6 py-4">
                    {element.totalOrderPrice}
                </td>
            </tr>
           )}











        </tbody>
    </table>
</div>













  </div>
  
  
  
  
  
  
  </>
}
