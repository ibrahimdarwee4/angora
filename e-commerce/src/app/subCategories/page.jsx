"use client";

import React, { useContext, useEffect } from "react";
import { subCategoriesContext } from "../(Context)/_SubCategoriesContext/SubCategoriesContextProvider";
import { categoryContext } from "../(Context)/_CategoryContext/CategoryContextProvider";
import Link from "next/link";

export default function page() {
  let { getCategories, categories } = useContext(categoryContext);
  let { getAllSubCategories, subCats, setSubCats } = useContext(subCategoriesContext);
 
  useEffect(() => {
    getAllSubCategories();
    getCategories();
  }, []);

  let updatedSubCats = subCats.map(function (element) {
      let categoryName = null;

      for (let index = 0; index < categories?.length; index++) {
        if (element.category == categories[index]?._id) {
          categoryName = categories[index]?.name;
        }
      }

      return { ...element, categoryName };
    });

    console.log(updatedSubCats);

  return (
    <>
      <div className="container sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto my-24 ">
        
        <div className="mx-24 mb-7 grid gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          
           


         {updatedSubCats.map((function(element){


          return (  <Link key={element._id}
            href={`/subCategories/${element._id}`}
            onClick={()=>{getSpecificSub(element._id)}}
            class="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {element.name}
            </h5>
            <p class="font-normal  text-blue-700 dark:text-gray-400">
             {element.categoryName}
            </p>
          </Link>









          )

         }))} 
          
          










        </div>
      </div>
    </>
  );
}
