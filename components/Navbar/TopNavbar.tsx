import React from 'react'

const links = [
  { label: "1" , ele: "Find a Store" },
  {label: "2", ele: "|"},
  { label: "3", ele: "Support"},
  {label: "4", ele: "|"},
  { label: "5",ele: " Track Your Order" },
  {label: "6", ele: "|"},
  { label: "7", ele: " Corporate" },
  {label: "8", ele: "|"},
  { label: "9", ele: " Sign In" },
];

const char = '|';

const TopNavbar = () => {
  return (
    <nav className='bg-gray-100 pt-[1vh] pb-[1vh] pr-[10vw] flex justify-end gap-[1vh] '>
        {links.map((link) => (
            <a
                key={link.label}
                href=''
                className='text-[11px] font-bold'
                
            >
                {link.ele}
            </a>
            
        ))}
    </nav>
  )
}

export default TopNavbar