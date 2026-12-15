import { Children, createContext, useContext, useState } from "react";

const cartContext = createContext();

export const CartProvider = ({children}) =>{

    const [cart,setCart] = useState([])

    const addToCart = (product) =>{
        const exists = cart.find(item=> item.id === product.id);
        if(exists){
            const updateCart = cart.map(item=>
                item.id===product.id ?{...item,qty:item.qty+1}:item
            );
            setCart(updateCart)
        }
        else {
            setCart([...cart,{...product , qty :1}])
        }
    }

    const removeFromCart = (id) =>{
        setCart(cart.filter(item=>item.id !==id))
    }

    const clearCart = ()=>{
        setCart([])
    }
    return (
        
        <cartContext.Provider value={{addToCart,cart,removeFromCart,clearCart}}>
            {children}
        </cartContext.Provider>
    );
};

export const useCart = () => useContext(cartContext)