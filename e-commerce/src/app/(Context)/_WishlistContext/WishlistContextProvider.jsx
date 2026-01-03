"use client"

import axios from 'axios'
import React, { createContext, useContext, useState } from 'react'
import { authContext } from '../_AuthContext/AuthContextProvider'
import toast from 'react-hot-toast'





export let wishlistContext=  createContext()



export default function WishlistContextProvider(props) {
  
 let{token}  =  useContext(authContext)
   const[products,setProducts] =  useState([])
  const[numOfItems , setNumOfItems] = useState(null)
  
  function addToWishlist (id) {
    axios.post("https://ecommerce.routemisr.com/api/v1/wishlist" , {productId:id} , {headers:{token}})
    .then((response)=> {
        console.log(response);
        toast.success("Successfully Added!")
        
    }).catch((error)=>{
        console.log(error);
        toast.error("There is an error")
    })
  }
  
  
  
 async function getWishlist () {
  if (!token) return;

    try {
        let response = await axios.get("https://ecommerce.routemisr.com/api/v1/wishlist" , {headers:{token}})
        console.log(response);
        
        setProducts(response.data.data)
        setNumOfItems(response.data.count)
    }catch(error) {


        console.log(error);
        
    }



  }
    

  function deleteProduct(id) {
  axios
    .delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`, { headers: { token } })
    .then((res) => {
      console.log(res);
      setProducts((prev) => prev.filter((product) => product._id !== id));
    })
    .catch((error) => {
      console.log(error);
    });
}

  
  
  
  
  
  return<wishlistContext.Provider value={{addToWishlist , getWishlist ,numOfItems ,products ,deleteProduct }}>
  
  {props.children}
  
  
  </wishlistContext.Provider>
}
