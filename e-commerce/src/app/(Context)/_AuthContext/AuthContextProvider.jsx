"use client"

import { useRouter } from 'next/navigation';
import React, { createContext, useEffect, useState } from 'react'

export let authContext = createContext()

export default function AuthContextProvider(props) {
  
  const router = useRouter();
  const [token,setToken]=useState(null)
  const [userId,setUserId]=useState(null)
useEffect(()=>{

  if(localStorage.getItem('token')&&localStorage.getItem("userId")){


  setToken(localStorage.getItem('token'))
   setUserId(localStorage.getItem("userId"))   
  }


},[])
  function logout (){
    setToken(null)
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
   router.push("/login")
  }
  
  return <authContext.Provider value={{token , setToken ,logout ,userId,setUserId}}>
  

    {props.children}
  </authContext.Provider>
}
