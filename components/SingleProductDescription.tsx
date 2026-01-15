"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ChevronDown, ChevronUp, Heart, Minus, Plus, 
  Truck, Ruler, Info, Facebook, Linkedin, Twitter 
} from 'lucide-react'; 
import { Product } from '../app/IProduct'; 
import { useCart } from "@/context/CartContext";

export default function SingleProductDescription({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('38');
  const [openSection, setOpenSection] = useState<string | null>('shipping');
  const { addToCart } = useCart();

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  if (!product) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4 font-sans text-gray-900">

      <div className="mb-8">
        <div className="w-20 h-24 border-2 border-black p-1">
          <Image 
            src={product.thumbnail} 
            alt="thumbnail" 
            width={80} 
            height={100} 
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold mb-3">Sizes</h3>
        <div className="flex gap-2">
          {['36', '38', '40', '42', '44'].map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-12 h-10 border flex items-center justify-center transition-all
                ${size === '36' || size === '44' ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}
                ${selectedSize === size ? 'bg-zinc-700 text-white border-zinc-700' : 'border-gray-300 hover:border-black'}
              `}
              disabled={size === '36' || size === '44'}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold mb-3">Quantity</h3>
        <div className="flex items-center gap-6">
          <div className="flex items-center border border-gray-300">
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2 border-r hover:bg-gray-50"><Minus size={16} /></button>
            <span className="px-6 py-2 font-medium">{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)} className="p-2 border-l hover:bg-gray-50"><Plus size={16} /></button>
          </div>
          <div className="flex gap-4 text-sm font-medium">
            <button className="flex items-center gap-1 underline"><Ruler size={16}/> Size guide</button>
            <button className="flex items-center gap-1 underline"><Info size={16}/> Care guide</button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 p-4 rounded-sm mb-6 space-y-2">
        <p className="text-sm flex items-center gap-2">
           <strong>Viewed:</strong> 54 people recently VIEWED this product.
        </p>
        <p className="text-sm flex items-center gap-2">
           <strong>Popular:</strong> {product.stock} items left in stock.
        </p>
      </div>

      <div className="space-y-3 mb-8">
        <button className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-zinc-800 transition-colors"
                onClick={() => addToCart(product)}>
          Add to cart
        </button>
        <button className="w-full border border-black py-4 font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          Add to Wishlist <Heart size={20} />
        </button>
      </div>

      <div className="border-t border-gray-200">
        <AccordionItem 
          title="Materials" 
          icon={<Info size={20}/>} 
          isOpen={openSection === 'materials'} 
          onToggle={() => toggleSection('materials')}
        >
          <p className="text-sm text-gray-600">Material: {product.brand} Fabric Collection</p>
        </AccordionItem>

        <AccordionItem 
          title="Shipping" 
          icon={<Truck size={20}/>} 
          isOpen={openSection === 'shipping'} 
          onToggle={() => toggleSection('shipping')}
        >
          <p className="text-sm leading-relaxed text-gray-600">
            {product.shippingInformation}. We are dedicated to ensuring swift delivery...
          </p>
        </AccordionItem>
      </div>

      <div className="flex justify-center gap-4 mt-10">
        {[Facebook, Twitter, Linkedin].map((Icon, i) => (
          <div key={i} className="p-2 bg-blue-600 text-white rounded-full cursor-pointer hover:opacity-80">
            <Icon size={18} fill="currentColor"/>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccordionItem({ title, icon, children, isOpen, onToggle } : any ) {
  return (
    <div className="border-b border-gray-200">
      <button onClick={onToggle} className="w-full py-4 flex items-center justify-between text-left">
        <div className="flex items-center gap-3 font-bold">
          {icon} <span>{title}</span>
        </div>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="pb-6 animate-in slide-in-from-top-1">{children}</div>}
    </div>
  );
}