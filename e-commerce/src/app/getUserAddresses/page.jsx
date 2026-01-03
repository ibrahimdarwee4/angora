"use client"

import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { authContext } from '../(Context)/_AuthContext/AuthContextProvider'
import { addressContext } from '../(Context)/_AddressContext/AddressContextProvider'

export default function page() {
    

 const [allAddresses,setAllAddresses]  = useState([])

  let{token}=useContext(authContext)
  let{getSpecificAddress , specificAddress} = useContext(addressContext)








 async function getUserAddressess () {
    
    let response = await axios.get("https://ecommerce.routemisr.com/api/v1/addresses" , {headers:{token}})
    console.log(response);
    
      setAllAddresses(response.data.data)

  }
   useEffect(()=>{

      getUserAddressess()

   }, [])
  



   function deleteAddress (id) {

    axios.delete (`https://ecommerce.routemisr.com/api/v1/addresses/${id}` , {headers:{token}})
    .then(function (response) {
           
      console.log(response);
      setAllAddresses(response.data.data)

    }).catch(function(error){


      console.log(error);
      
    })



   }
  
  
  
  
  
  return <>
        <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 ">





<div class="relative overflow-x-auto">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" class="px-6 py-3">
                    City
                </th>
                <th scope="col" class="px-6 py-3">
                    Details
                </th>
                <th scope="col" class="px-6 py-3">
                    Name
                </th>
                <th scope="col" class="px-6 py-3">
                    Phone
                </th>
                <th scope="col" class="px-6 py-3">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>




       


           {allAddresses?.map((element)=>{
            return ( <tr key={element?._id} class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {element?.city}
                </th>
                <td class="px-6 py-4">
                    {element?.details}
                </td>
                <td class="px-6 py-4">
                    {element?.name}
                </td>
                <td class="px-6 py-4">
                    {element?.phone}
                </td>
                  <td class="px-6 py-4">
                   <span onClick={()=>{deleteAddress(element._id)}} className='hover:underline text-red-700 cursor-pointer' >delete</span>
                </td>
                 <td class="px-6 py-4">
                   <span onClick={()=>{getSpecificAddress(element._id)}} className='hover:underline text-blue-700 cursor-pointer' >Details</span>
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
