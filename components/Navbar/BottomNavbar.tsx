"use client"
import React from 'react'
import Link from 'next/link'
import Image from 'next/image';
import { FaSearch, FaHeart, FaShoppingCart, FaUser } from 'react-icons/fa'
import { useCart } from '@/context/CartContext';


const menuItems = [
  { label: "Up to 60% Off", href: "/offers" },
  { label: "Women", href: "/category/women" },
  { label: "Men", href: "/men" },
  { label: "Kids", href: "/category/kids" },
  { label: "Gift Voucher", href: "/gift-voucher" },
  { label: "International Brands", href: "/brands" },
  { label: "Apparels", href: "/apparels" },
];


export const BottomNavbar = () => {
  const { cartCount } = useCart();
  return (
    <nav>
        <div className="container flex items-center justify-around py-4 container mx-auto">

            <div className="lg:hidden">
                <button className="text-gray-800 text-2xl font-bold focus:outline-none">
                    ☰
                </button>
            </div>

            <Link href="/" className="text-2xl font-bold text-blue-700">
                <Image 
                  src="https://storage.apex4u.com/apex_logo_website_170x80.png"
                  height={100}
                  width={300}
                  alt='Apex logo'
                  className='h-[5vh] w-[100%]'
                ></Image>
            </Link>

            <div className="hidden lg:flex space-x-6">
            {menuItems.map((item) => (
                <Link
                key={item.label}
                href={item.href}
                className="text-gray-800 hover:text-blue-600 font-small"
                >
                {item.label}
                </Link>
            ))}
            </div>

            <div className="hidden md:flex space-x-4 text-gray-700">
                <FaSearch className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                <FaHeart className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                <Link href={"/carts"}> <div className="relative">
                    <FaShoppingCart className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                    <span className="absolute -top-4 -right-4  text-[black] rounded-full px-2 text-xl">
                        {cartCount}
                    </span>
                    </div> 
                </Link>
                <FaUser className="w-5 h-5 cursor-pointer hover:text-blue-600" />
            </div>
      </div>

    </nav>
  )
}
