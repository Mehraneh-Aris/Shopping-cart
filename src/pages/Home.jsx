import React from 'react';
import ProductList from '../components/productList'
import Cart from '../components/cart'
import {CartProvider} from '../context/cartContext'


function Home() {
  return (
    <>
    <CartProvider>
      <Cart />
      <ProductList />
    </CartProvider>
    </>
  );
}

export default Home;