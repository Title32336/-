"use client";

import { use } from "react";
import { products, type Product } from "@/data/products";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { useState, useEffect } from "react";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { addToCart } = useCart();
    const { id } = use(params);
    const product = products.find((p) => p.id === id);

    const [isLiked, setIsLiked] = useState(false);

    // Load liked products from localStorage on mount
    useEffect(() => {
        const likedProducts = JSON.parse(localStorage.getItem("likedProducts") || "[]") as string[];
        setIsLiked(likedProducts.includes(id));
    }, [id]);

    if (!product) {
        return <div>Продукт не найден</div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
    };

    const handleLikeToggle = () => {
        const likedProducts = JSON.parse(localStorage.getItem("likedProducts") || "[]") as string[];
        let newLikedProducts: string[];

        if (likedProducts.includes(id)) {
            newLikedProducts = likedProducts.filter((pid) => pid !== id);
            setIsLiked(false);
        } else {
            newLikedProducts = [...likedProducts, id];
            setIsLiked(true);
        }

        localStorage.setItem("likedProducts", JSON.stringify(newLikedProducts));
    };

    // Sample specifications (expand based on product data if available)
    const specifications = {
        "Display": product.name.includes("iPhone") ? "6.1-inch Super Retina XDR" : "N/A",
        "Processor": product.name.includes("iPhone") ? "A16 Bionic" : "N/A",
        "Battery": "Up to 20 hours video playback",
        "Weight": "204g",
    };

    return (
        <div className="container mx-auto px-4 py-16">
            <Button variant="ghost" onClick={() => router.back()} className="mb-8">
                <ArrowLeft className="mr-2 h-4 w-4" /> Назад
            </Button>
            <div className="grid md:grid-cols-2 gap-12">
                <div className="relative aspect-square">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain rounded-lg"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-4xl font-bold">{product.name}</h1>
                        <Button
                            size="icon"
                            variant="ghost"
                            className="bg-white/80 hover:bg-white"
                            onClick={handleLikeToggle}
                        >
                            <Heart
                                className={`h-6 w-6 ${isLiked ? "fill-red-500 text-red-500" : "fill-none text-gray-500"}`}
                            />
                        </Button>
                    </div>
                    <p className="text-xl text-gray-600">{product.category}</p>
                    <p className="text-3xl font-bold">${product.price}</p>
                    {product.originalPrice && (
                        <p className="text-xl text-gray-500 line-through">
                            ${product.originalPrice}
                        </p>
                    )}
                    <Button className="w-full bg-black hover:bg-gray-800" onClick={handleAddToCart}>
                        Добавить в корзину
                    </Button>
                    <div>
                        <h2 className="text-2xl font-semibold mb-2">Описание</h2>
                        <p className="text-gray-700">
                            {product.description || `Подробное описание ${product.name}. Этот продукт предлагает передовые технологии и стильный дизайн, идеально подходящий для повседневного использования.`}
                        </p>
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold mb-2">Характеристики</h2>
                        <ul className="list-disc pl-5 space-y-2 text-gray-700">
                            {Object.entries(specifications).map(([key, value]) => (
                                <li key={key}>
                                    <strong>{key}:</strong> {value}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}