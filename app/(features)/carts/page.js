"use client"
import Image from "next/image";
import {useCart} from "../../../context/CartContext"
import IProduct from '../../IProduct'

export default function CartSummary() {
    const {cartItems } = useCart();
    const {cartCount}  = useCart();

  return (
    <div className="max-w-md mx-auto bg-white p-6 font-sans text-sm">
      <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
      
      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-bold mb-4">Finalized Items</h3>

         <div className="space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-gray-100 pb-4">
              <div className="relative w-20 h-16 bg-gray-50 flex-shrink-0">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-contain p-1"
                />
              </div>
              
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    {/* <p className="text-gray-500 text-xs">{item.description}</p> */}
                    <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    {item.oldPrice && (
                      <span className="text-gray-400 line-through mr-2">৳ {item.price}</span>
                    )}
                    <span className="font-bold">৳ {item.price}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        

        {/* Totals Section */}
        <div className="mt-6 space-y-2 text-gray-700">
          <div className="flex justify-between">
            <span>Number of Items</span>
            <span>4</span>
          </div>
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>৳ 6,460</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated Shipping Cost</span>
            <span>৳ 0</span>
          </div>
          
          <div className="border-t border-black mt-4 pt-4 flex justify-between font-bold text-base">
            <span>Total</span>
            <span>৳ 6,460</span>
          </div>
        </div>
      </div>
    </div>
  );
}