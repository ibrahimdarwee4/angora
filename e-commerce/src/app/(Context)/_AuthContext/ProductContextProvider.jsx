"use client"
import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'

export let productContext = createContext()


export default function ProductContextProvider(props) {
  
  const [products , setProducts] = useState([])
  

  async function getProducts(category){
    let response = await axios.get("https://ecommerce.routemisr.com/api/v1/products")
 
  setProducts(response.data.data)
   console.log("productsss" ,   response.data.data);
  }
  useEffect(()=>{
   getProducts()
  }, [])
  
  return <productContext.Provider value={{products , setProducts ,getProducts}}>


  
  {props.children}


  </productContext.Provider>
}
