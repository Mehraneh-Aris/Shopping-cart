import React from 'react';
import ProductCard from './productCard'
import '../styles/productList.css'

const products = [
    {id:1, productname:"آدامس بایودنت با طعم هندوانه", price : 25000},
    {id:2, productname:"آدامس بایودنت با طعم دارچین", price : 20000},
    {id:3, productname:"آدامس بایودنت با طعم استیک", price : 30000},
]


function ProductList() {
  return (
   <>
    <div className="product-list-container">
        <h2 className="section-title">محصولات ویژه</h2>
        <div className="product-list">
            {products.map(product =>(
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    </div>
   </>
  );
}

export default ProductList;