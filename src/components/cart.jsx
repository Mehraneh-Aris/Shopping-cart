import React from 'react';
import { useState } from 'react';
import '../styles/cart.css'
import { FaShoppingBag } from 'react-icons/fa'
import {useCart} from '../context/cartContext'

const Cart = () => {
  const {cart, removeFromCart, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const cartItemsCount = cart.reduce((count, item) => count + item.qty, 0);

  const toggleCart = () => setIsOpen(!isOpen)
  return (
    <>
      <div className="cart-wrapper">
        <div className="cart-icon" onClick={toggleCart}>
          <FaShoppingBag />
          {cartItemsCount > 0 && (
            <span className="cart-badge">{cartItemsCount}</span>
          )}
        </div>

        {isOpen && (
          <div className="cart-dropdown">
            <div className="cart-header">
              <h3>سبد خرید ({cartItemsCount})</h3>
              <button onClick={toggleCart} className="close-btn">+</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">سبد خرید شما خالی است </p>
            ) : (
              <div className="cart-items">
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>

                    <div className="item-info">
                      <span className="item-name">{item.productname}</span>
                      <span className="item-qty">{item.qty}*{item.price.toLocaleString()}</span>
                    </div>
                    <div className="item-actions">
                      <span className="item-total">{(item.qty * item.price).toLocaleString()}</span>

                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>حذف</button>
                    </div>

                  </div>
                ))}

                <div className="cart-summary">
                  <div className="total-section">
                    <span>جمع کل :</span>
                    <span className="total-price">{total.toLocaleString()} تومان</span>
                  </div>
                  <button className="checkout-btn">پرداخت</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>


    </>
  );
}

export default Cart;