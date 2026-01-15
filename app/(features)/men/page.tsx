"use client"
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer";
import SideFilter from "@/components/Filter/SideFilter";
import TopFilter from "@/components/Filter/TopFilter";
import { Product } from "../../IProduct";
import { useParams } from "next/navigation";

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(true); 
  const [heightWidth, setHeightWidth] = useState(500);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [cols, setCols] = useState('grid-cols-2');
  const [colSpan, setColSpan] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const observerTarget = useRef(null);

  const params = useParams();
  const category = 'beauty';

  const fetchProducts = async () => {
        console.log(cols);

        if (isLoading || !hasMore) return;
        
        setIsLoading(true);
        try {
        const res = await fetch(`https://dummyjson.com/products/category/${category}?limit=10&skip=${skip}`);
        const data = await res.json();
        
        if (data.products.length === 0) {
            setHasMore(false);
        } else {
            setProducts(prev => [...prev, ...data.products]);
            setSkip(prev => prev + 10);
        }
        } catch (err) {
        console.error("Error fetching products:", err);
        } finally {
        setIsLoading(false);
        }
    };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          fetchProducts();
        }
      },
      { threshold: 1.0 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [skip, hasMore, isLoading]);

  return (
    <div className={`${isHovered ? 'opacity-60' : 'opacity-100'}`}>
      <title>Men | Apex</title>
      <div className="py-[1vh] ">
        <section>
          <p className="text-[12px] font-bold  mb-[24px] md:px-[60px] container mx-auto" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>Page / Men</p>
          <div className="h-[25vh] my-5">
            <Image
                src="https://storage.apex4u.com/42ad0f36-b846-4586-a9db-f39b23fd789e.jpg"
                width={100}
                height={300}
                alt="Description of the product or image content" 
                className="h-[30vh] w-[100%]"
                />
          </div>
        </section>

        <section className="py-[20px] md:px-[60px] container mx-auto">

          <TopFilter isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} cols={cols} setCols={setCols} colSpan={colSpan} setColSpan={setColSpan} />

          <div className="flex gap-4">
            {isOpen && (
              <aside className="w-[250px] shrink-0">
                <SideFilter />
              </aside>
            )}
            
            <div className={`grid ${cols}  gap-5 w-full`}>
              {products.map((product, ind) => {
                const isLarge = ( ind%18 === 0 || ind%18 === 11);
                const showColSpan = (isLarge && colSpan === "col-span-2 row-span-2") ? 'col-span-2 row-span-2' : '';
                return(
                    <Link href={`/men/${product.id}`} key={product.id} className={`block ${showColSpan}`}>
                 <div className={`relative overflow-hidden`} 
      >
                     <Image 
                        height={heightWidth} 
                        width={heightWidth} 
                        src={product.thumbnail} 
                        alt={product.title} 
                        className="object-cover transition-transform duration-300 hover:scale-130"
                     />
                  </div>
                  <p className="text-[12px] mt-2">{product.title}</p>
                  <p className="font-bold text-[12px]">${product.price}</p>
                </Link>
                )
              })}
            </div>
          </div>
        </section>
      </div>
      <div ref={observerTarget} className="h-10 w-full flex justify-center items-center">
            {isLoading && <p className="text-sm text-gray-500">Loading more products...</p>}
            {!hasMore && <p className="text-sm text-gray-400">No more products to show.</p>}
        </div>
    </div>
  );
}