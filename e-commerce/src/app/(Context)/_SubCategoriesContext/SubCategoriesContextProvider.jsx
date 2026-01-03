"use client"



import React, { createContext, useContext, useState } from 'react'
import { categoryContext } from '../_CategoryContext/CategoryContextProvider'
import axios from 'axios'


export let subCategoriesContext = createContext()


export default function SubCategoriesContextProvider(props) {
 
 const[specificSub , setSpecificSub]= useState(null)
 const[subCats , setSubCats ] = useState([])
 let {categories} =useContext(categoryContext)
 
 
async function getAllSubCategories (){

  try{
    let response = await   axios.get("https://ecommerce.routemisr.com/api/v1/subcategories" )
  console.log(response);
   setSubCats(response.data.data) 
  }catch(error) {
    console.log(error);
    
  }



  

 }

 



async function getSpecificSub (id){
 
try{
  let response = await axios.get(`https://ecommerce.routemisr.com/api/v1/subcategories/${id}` )
  setSpecificSub(response.data.data)
console.log(response);

}catch(error) {
  console.log(error);
  
}






}









 
 
 
 
 
 
 
 
 
 return <subCategoriesContext.Provider value={{getAllSubCategories , subCats ,setSubCats , getSpecificSub ,setSpecificSub ,specificSub}}>
  


{props.children}


  </subCategoriesContext.Provider>
}
