import React from 'react';
import ProductList from '../components/productList'
import Cart from '../components/cart'

console.log('ProductList =', ProductList);
console.log('Cart =', Cart);

function Home() {
  return (
    <div>
      <Cart />
      <ProductList />
    </div>
  );
}

export default Home;