"use client";

import axios from "axios";
import React, { createContext, useContext, useState } from "react";
import { authContext } from "../_AuthContext/AuthContextProvider";
import toast from "react-hot-toast";
import { BallTriangle } from 'react-loader-spinner'

export let cartContext = createContext();

export default function CartContextProvider(props) {
  let { token } = useContext(authContext);
  const [cartId, setCartId] = useState(null);
  const [products, setProducts] = useState([]);
  const [numOfCartItems, setNumOfCartItems] = useState(null);
  const [totalPrice, setTotalPrice] = useState(null);
   let [isLoading,setIsLoading] = useState(true)

  function addToCart(id) {
    axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId: id },
        { headers: { token: token } }
      )
      .then(function (response) {
        console.log(response);

        toast.success("Successfully added!");
      })
      .catch(function (error) {
        console.log(error);

        toast.error("There is an error!");
      }).finally(() => {
  setIsLoading(false);
});
  }

  function getUserCart() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token },
      })
      .then((response) => {
         setCartId(response.data.cartId);
        setNumOfCartItems(response.data.numOfCartItems);
        setProducts(response.data.data.products);
        setTotalPrice(response.data.data.totalCartPrice);
       console.log(response);
       
      })
      .catch((error) => {
    
      }).finally(() => {
  setIsLoading(false);
});
  }


  function removeCartItem (id) {

    axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}` , {headers : {token}} )
    .then(function(response){
        setCartId(response.data.cartId);
        setNumOfCartItems(response.data.numOfCartItems);
        setProducts(response.data.data.products);
        setTotalPrice(response.data.data.totalCartPrice);
                
                toast.success("Removed Successfully!")

    }).catch(function(error) {
       
        toast.error("There is an Error!")
        
    }).finally(() => {
  setIsLoading(false);
});


  }


  function updateItemQuantity (id ,count){
    axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}` , {count : count} , {headers:{token}}) 
    .then(function (response) {
         setCartId(response.data.cartId);
        setNumOfCartItems(response.data.numOfCartItems);
        setProducts(response.data.data.products);
        setTotalPrice(response.data.data.totalCartPrice);
        toast.success("Quantity Updated!")        
    })
    .catch((function(error){
        toast.error("There is an Error!")
        

    })).finally(() => {
  setIsLoading(false);
});
  }



  function clearCart () {

    axios.delete("https://ecommerce.routemisr.com/api/v1/cart", {headers:{token}})
    .then(function(response) {

         setNumOfCartItems(null);
        setProducts([]);
        setTotalPrice(null);

        console.log(response);
        
    })
    .catch(function(error) {




        console.log(error);
        
    }).finally(() => {
  setIsLoading(false);
});


  }





 

  return (
    <cartContext.Provider
      value={{
        addToCart,
        totalPrice,
        setTotalPrice,
        getUserCart,
        setCartId,
        setProducts,
        products,
        cartId,
        numOfCartItems,
        setNumOfCartItems,
        removeCartItem,
        updateItemQuantity,
        clearCart,
        isLoading
      }}
    >
      {props.children}
    </cartContext.Provider>
  );
}
