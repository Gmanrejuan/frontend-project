"use client"
import { Product } from "@/app/IProduct";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import SingleProductDescription from "@/components/SingleProductDescription";

export default function ProductDescription() {
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const params = useParams();
    const id = params.id;

    useEffect(() => {
        const fetchSingleProduct = async () => {
            if (!id) return;
            
            setIsLoading(true);
            try {
                // Fetch specific product by ID
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                
                if (!res.ok) throw new Error("Product not found");
                
                const data = await res.json();
                setProduct(data as Product);
            } catch (err) {
                console.error("Error fetching product:", err);
                setError("Could not load product details.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchSingleProduct();
    }, [id]); // Re-run if ID changes

    if (isLoading) return <div className="p-10 text-center">Loading product...</div>;
    if (error) return <div className="p-10 text-center text-red-500">{error}</div>;
    if (!product) return null;

    return (
        <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Section */}
            <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <Image 
                    src={product.thumbnail} 
                    alt={product.title} 
                    fill 
                    className="object-contain"
                />
            </div>
            
            <SingleProductDescription product={product}></SingleProductDescription>
        </div>
    );
}