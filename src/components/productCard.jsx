import React from 'react';
import '../styles/productCard.css'
import { useCart } from '../context/cartContext';
import img1 from '../assets/1595236271.jpg';
import img2 from '../assets/6264961900586(1).jpg';
import img3 from '../assets/6264961900791(1).jpg';


const productsImage = {
    1: img1,
    2: img2,
    3: img3
};


const ProductCard = ({product}) => {

    const {addToCart} = useCart();
    
  return (
   <>
    <div className="product-card">
        <div className="product-image">
            <img src={productsImage[product.id]} alt={product.productname} />
        </div>

        <div className="product-info">
            <h3>{product.productname}</h3>
            <p className="price">{product.price.toLocaleString()}تومان </p>
        </div>

        <button
        onClick={() => addToCart(product)}
        className="add-to-cart-btn">
            افزودن به سبد خرید
        </button>
    </div>

   </>
  );
}

export default ProductCard;