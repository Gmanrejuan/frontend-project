import Link from 'next/link';
import React from 'react'

const elements = [
    {key: "1", title: "Backpack"}, 
    {key: "2", title: "Belt"}, 
    {key: "3", title: "Boot"}, 
    {key: "4", title: "Socks"}
];

const SideFilter = () => {
  return (
    <section className='pt-[15px] border-t-1 border-gray'>
        <p >Style</p>
        <div  className="grid grid-cols-2 gap-[5px]">
            {elements.map((element) => (
                <Link href={`/products/men/${element.title.toLowerCase()}`} key={element.key}
                className='p-4 border border-[#c6c4c4] rounded  '>
                <p>{element.title}</p>
                </Link>
            ))}
        </div>
    </section>
  )
}

export default SideFilter