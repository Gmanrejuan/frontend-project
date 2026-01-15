"use client"
import { Product } from "@/app/IProduct";
import { createContext, ReactNode, useContext, useState } from "react";

interface CartContextType{
    cartCount: number;
    cartItems: Product[];
    addToCart: (product: Product) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export default function CartProvider({children} : {children: ReactNode}){
    const [cartItems, setCartItems] = useState<Product[]>([]);
    
    const addToCart = (product : Product) => {
        setCartItems((prev) => [...prev, product]);
    };

    const cartCount = cartItems.length;

    return(
        <CartContext.Provider value={{cartCount, cartItems, addToCart}}>
            {children}
        </CartContext.Provider> 
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if(!context) throw new Error("useCart must be used within a CartProvider");
    return context;
};