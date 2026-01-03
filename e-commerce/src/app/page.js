"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Categories from "@/app/Categories/page";
import Products from '@/app/Products/page'
export default function page() {
 

  return (
    <div>
      <Categories />

      <Products/>
    </div>
  );
}
