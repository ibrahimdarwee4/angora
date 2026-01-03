"use client"


import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function page() {



const [users,setUsers]=useState([])

async function getUsers() {
 let response =  await axios.get("https://ecommerce.routemisr.com/api/v1/users")
    
    console.log(response.data.users);
    setUsers(response.data.users)
    
}

useEffect(()=> {

    getUsers(); 



},[])










  return (
    <div>
      




<div class="relative my-32 overflow-x-auto w-3/4 mx-auto bg-gray-50 shadow-sm rounded-lg border border-gray-200">
  <table class="w-full text-sm text-left rtl:text-right text-gray-600">
    <thead class="text-sm text-gray-600 bg-gray-100 border-b border-gray-200">
      <tr>
        <th class="px-6 py-3 font-bold">ID</th>
        <th class="px-6 py-3 font-bold">Name</th>
        <th class="px-6 py-3 font-bold">Email</th>
        <th class="px-6 py-3 font-bold">Created At</th>
      </tr>
    </thead>
    <tbody>
      {users.map((element)=><tr class="bg-white border-b border-gray-200">
        <th class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
          {element._id}
        </th>
        <td class="px-6 py-4">{element.name}</td>
        <td class="px-6 py-4">{element.email}</td>
        <td class="px-6 py-4">{element.createdAt}</td>
      </tr>)}
   
    </tbody>
  </table>
</div>





















    </div>
  )
}
