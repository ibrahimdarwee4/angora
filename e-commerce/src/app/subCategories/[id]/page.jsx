"use client"

import { productContext } from '@/app/(Context)/_AuthContext/ProductContextProvider'
import { categoryContext } from '@/app/(Context)/_CategoryContext/CategoryContextProvider'
import { subCategoriesContext } from '@/app/(Context)/_SubCategoriesContext/SubCategoriesContextProvider'
import { useParams } from 'next/navigation'
import React, { useContext, useEffect } from 'react'

export default function page() {

    
let {categories , getCategories} =    useContext(categoryContext)
let {id} =  useParams()
let {getSpecificSub ,setSpecificSub ,specificSub} = useContext(subCategoriesContext)
let{getProducts , products} = useContext(productContext)
  useEffect(()=>{ 
    getSpecificSub(id)
    getCategories()
    getProducts()
  },[id])
  
let categoryName = null
for (let index = 0; index < categories?.length; index++) {
    if(categories[index]?._id === specificSub?.category){
        categoryName=categories[index]?.name
    }
    
}


 let updatedSubCat = {
    ...specificSub , 
    categoryName
 }
  
 console.log( "UPDATED SUBBB" , updatedSubCat);
 


let newProducts = []

if (products?.length && specificSub?._id) {
  newProducts = products.filter((element) => {
    return element?.subCategory?._id === specificSub._id
  })
}



console.log("New PRODUCTS : " ,newProducts);


  
  return <>
  
  <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 ">



<div class="block max-w-sm p-6 w-3/4 mx-auto text-center h-56 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">

<h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{updatedSubCat.name}</h5>
<p class="font-normal text-gray-700 dark:text-gray-400">{updatedSubCat.categoryName}</p>
</div>





</div>


  </>
}
