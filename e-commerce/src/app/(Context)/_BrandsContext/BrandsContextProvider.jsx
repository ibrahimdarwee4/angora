
"use client"


import axios from 'axios';
import React, { createContext, useState } from 'react'



export let brandsContext  = createContext()

export default function BrandsContextProvider({children}) {
  
   const [brand , setBrand] = useState(null)
  
  
  async   function getSpecificBrand (id) {

     try{
        let response = await   axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`)
      console.log(response);
      setBrand(response.data.data)
     }catch(error) {
        console.log(error);
        
     }
       

    }
  
  
  
  
  
  
  return <brandsContext.Provider value={{getSpecificBrand , brand}}>
  
  
  {children}


  </brandsContext.Provider>
}
