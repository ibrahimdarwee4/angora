"use client"

import { productContext } from '@/app/(Context)/_AuthContext/ProductContextProvider'
import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'

export default function page() {

  let { products } = useContext(productContext)
  const [catProducts, setCatProducts] = useState([])
  const [category, setCategory] = useState(null)
  let param = useParams()
  console.log(param)
  let id = param.id
  console.log(id)

  async function getSpecificCategory(id) {
    try {
      let response = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
      
      setCategory(response.data.data)
      console.log(category);
      
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getSpecificCategory(id)
  }, [id])

  useEffect(() => {
        if (!category || !products) return


    let newProducts = products.filter((element) => {
      return element.category._id === category._id
    })

    setCatProducts(newProducts)
    console.log(newProducts);
    
  }, [category,products])

  return (
    <div>
      <div className='container'>
        <div className='image w-[450px] h-[450px] mx-auto mt-28 shadow-2xl border-4 border-black '>
          <img src={category?.image} alt={category?.name} className='w-full h-full' />
        </div>

        <div className='content'>
          <h1 className='font-bold text-5xl text-center mt-11'>{category?.name}</h1>
        </div>












        <div className='categoryProducts mx-32 my-32 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>





            {catProducts.map((element)=><div class="bg-neutral-100 h-1/4 block max-w-sm border border-gray-200 rounded-lg shadow-sm">
    <Link href="">
        <img class="rounded-t-lg" src={element.imageCover} alt={element.title} />
    </Link>
    <div class="p-6 text-center">
                <h1 className='font-bold'>{element.title}</h1>

                    {element.priceAfterDiscount?  <div><h2 className='font-bold line-through'>Price : {element.price} </h2> <span>{element.priceAfterDiscount}</span></div> : <h2 className='font-bold '>Price : {element.price} </h2>}

               
                <button type="button" className='bg-blue-500 cursor-pointer shadow-2xl w-full text-white hover:bg-transparent hover:border-2 hover:text-black hover:border-black py-3.5 my-5  rounded-xl transition-all duration-150'>Add to Cart</button>
    </div>
</div>
)}







        </div>











      </div>
    </div>
  )
}
