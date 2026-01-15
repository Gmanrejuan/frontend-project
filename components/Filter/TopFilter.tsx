"use client"
import React from 'react'
import { TfiLayoutGrid4 } from 'react-icons/tfi'
import {CgLayoutGrid} from 'react-icons/cg'
import { useParams } from 'next/navigation'

interface TopFilterProps {
  isOpen: boolean;
  onToggle: () => void;
  setCols: React.Dispatch<React.SetStateAction<string>>;
  setColSpan: React.Dispatch<React.SetStateAction<string>>;
}

const TopFilter = ({ isOpen, onToggle, setCols, setColSpan }: TopFilterProps) => {

  const param = useParams();
  const category = param.category;

  return (
    <section className="h-[10vh] w-full border border-gray-200 my-[20px] flex justify-around items-center md:px-[60px] gap-[10px] ">
      <div className='flex-1 flex justify-between gap-5 border-r border-gray-500 '>
        {isOpen && <p className='p-2'>Hide filter</p> }
        <button 
          className="p-2" 
          onClick={onToggle}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sliders-horizontal-icon lucide-sliders-horizontal"><path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/></svg>
        </button>
      </div>
      <h2 className='text-2xl font-bold'>Men</h2>

      <div className='flex-4 flex justify-end '>
        <button className="p-2 text-2xl" onClick={()=>{setCols(()=> 'grid-cols-2'); setColSpan(() => "")}}><CgLayoutGrid/> </button>
        <button className="text-2xl p-2" onClick={()=>{setCols(()=> 'grid-cols-4'); setColSpan(() => "")}}><TfiLayoutGrid4/> </button>
        <button className="text-2xl p-2" onClick={()=>{setCols(()=> 'grid-cols-4'); setColSpan(() => 'col-span-2 row-span-2')}}> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-dashboard-icon lucide-layout-dashboard"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg> </button>
      </div>

      </section>
  )
}

export default TopFilter;