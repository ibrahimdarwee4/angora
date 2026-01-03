"use client";

import React, { useState, createContext } from "react";
import axios from "axios";

export const categoryContext = createContext();

export default function CategoryContextProvider({ children }) {
  const [categories, setCategories] = useState([]);

  async function getCategories() {
    let response = await axios.get(
      "https://ecommerce.routemisr.com/api/v1/categories"
    );
    setCategories(response.data.data);
  }

  return (
    <categoryContext.Provider value={{ getCategories, categories }}>
      {children}
    </categoryContext.Provider>
  );
}
