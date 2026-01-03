"use client"

import React, { createContext, useContext, useState } from 'react'
import { authContext } from '../_AuthContext/AuthContextProvider';
import axios from 'axios';
import { useRouter } from 'next/navigation';


 export const addressContext = createContext()


export default function AddressContextProvider(props) {
  
  
  
  const [specificAddress , setSpecificAddress] = useState("");
let {token} = useContext(authContext)
const router = useRouter()
  
async function getSpecificAddress (id) {
 
    try {
            let response = await axios.get(`https://ecommerce.routemisr.com/api/v1/addresses/${id}` , {headers : {token}})
            console.log(response);
            setSpecificAddress(response.data.data)
             router.push("/getSpecificAddress")

    }catch (error) {


        console.log(error);
        
    }





}
  
  
  
  return <addressContext.Provider value={{getSpecificAddress , specificAddress }}>
  
  {props.children}
  
  </addressContext.Provider>
}
