import React from "react";
import { FaTruck, FaBullhorn, FaStar } from "react-icons/fa";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const elements = [
  {
    icon: FaTruck,
    title: "Fast Delivery",
    desc: "Get fast and hassle-free delivery of your orders to your doorstep. Ensuring a seamless and hassle-free experience.",
  },
  {
    icon: FaBullhorn,
    title: "Super Deals",
    desc: "Stay updated on all our latest news, offers, and campaigns.",
  },
  {
    icon: FaStar,
    title: "Apex Rewards",
    desc: "Unlock a world of exciting benefits with Apex Rewards loyalty program.",
  },
];

const Footer = () => {
  return (
    <footer className="bg-white border-t-1 border-gray-200 mt-10">
      <div className=" flex  border-gray-200 text-center container mx-auto">
        {elements.map((el, index) => {
          const Icon = el.icon;
          return (
            <div key={index} className="p-4 border-r border-gray-200 flex-1">
              <Icon className="mx-auto text-5xl mb-2" />
              <h3 className="mb-1">{el.title}</h3>
              <p className="text-gray-500 text-[10px]">{el.desc}</p>
              <a href="#" className="underline mt-2 inline-block text-[10px]">
                Learn More
              </a>
            </div>
          );
        })}

        <div className="p-4">
          <div className="flex justify-center  space-x-3 my-4">
            <FaFacebookF className="w-6 h-6 text-blue-600 cursor-pointer" />
            <FaInstagram className="w-6 h-6 text-pink-500 cursor-pointer" />
            <FaYoutube className="w-6 h-6 text-red-600 cursor-pointer" />
            <FaLinkedinIn className="w-6 h-6 text-blue-700 cursor-pointer" />
          </div>
          <h3 className="mb-2">Stay Connected</h3>
          <p className="text-gray-500 text-[10px] mb-2">
            Keep up with the latest styles, news and offers on our social
            channels.
          </p>
          
        </div>
      </div>
    <div className="mx-auto flex border-b border-[gray] text-center"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 py-10 px-4 border-b">
        <div>
          <h3 className="font-bold mb-2">Sign up and Stay Updated</h3>
          <p className="text-gray-500 text-sm mb-2">
            Sign up and stay updated with the latest product launches and
            offers!
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-300 p-2 flex-1 focus:outline-none"
            />
            <button className="bg-black text-white px-4">→</button>
          </div>
        </div>

        {/* About Apex */}
        <div>
          <h3 className="font-bold mb-2">About Apex</h3>
          <ul className="text-gray-500 text-sm space-y-1">
            <li>
              <a href="#" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Sustainability
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Press Release
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-bold mb-2">Help</h3>
          <ul className="text-gray-500 text-sm space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Shipping & Delivery
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                How to order
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Exchange & Return Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Warranty Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        
        
      </div>

      {/* Bottom Row: Payment & Copyright */}
      <div className="bg-[black] py-2 px-2">
        
        <p className="text-[white] text-[12px] text-center">
          © Apex Footwear Limited 2026
        </p>
      </div>
    </footer>
  );
};

export default Footer;
