"use client"

import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Link from 'next/link';

import Slider from "react-slick";
import { categoryContext } from '../(Context)/_CategoryContext/CategoryContextProvider';

export default function page() {

const settings = {
    dots: true,    
    infinite: true,    
    speed: 500,        
    slidesToShow: 1,   
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000
  };
let {getCategories ,  categories}= useContext(categoryContext)

useEffect (()=>{

getCategories ();

} , [])



return <>


<Slider className='my-32 w-3/4 mx-auto' {...settings}>
     
     {categories.map((element)=> <div  key={element._id}>

          
       <Link href={`/Categories/${element._id}`}     > <img src={element.image} className='w-full h-[350px]' alt={element.name}   /></Link>



      </div> )}

    </Slider>








</>


} 