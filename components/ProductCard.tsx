"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star } from "lucide-react";
import { type Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();
    const router = useRouter();
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        const likedProducts = JSON.parse(localStorage.getItem("likedProducts") || "[]") as string[];
        setIsLiked(likedProducts.includes(product.id));
    }, [product.id]);

    const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        addToCart(product);
    };

    const handleCardClick = () => {
        router.push(`/product/${product.id}`);
    };

    const handleLikeToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        const likedProducts = JSON.parse(localStorage.getItem("likedProducts") || "[]") as string[];
        let newLikedProducts: string[];

        if (likedProducts.includes(product.id)) {
            newLikedProducts = likedProducts.filter((id) => id !== product.id);
            setIsLiked(false);
        } else {
            newLikedProducts = [...likedProducts, product.id];
            setIsLiked(true);
        }

        localStorage.setItem("likedProducts", JSON.stringify(newLikedProducts));
    };

    return (
        <div
            className="group bg-white rounded-2xl shadow-sm border hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
            onClick={handleCardClick}
        >
            <div className="relative aspect-square bg-gray-50 p-6">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={product.isNew}
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                        <Badge className="bg-blue-600 hover:bg-blue-700">Новинка</Badge>
                    )}
                    {product.isSale && <Badge variant="destructive">Скидка</Badge>}
                </div>
                <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white"
                    onClick={handleLikeToggle}
                >
                    <Heart
                        className={`h-4 w-4 ${isLiked ? "fill-red-500 text-red-500" : "fill-none text-gray-500"}`}
                    />
                </Button>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-sm text-gray-500">{product.category}</p>
                </div>
                {product.rating && (
                    <div className="flex items-center gap-2">
                        <div className="flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium ml-1">{product.rating}</span>
                        </div>
                        {product.reviews && (
                            <span className="text-sm text-gray-500">({product.reviews})</span>
                        )}
                    </div>
                )}
                {product.colors && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Цвета:</span>
                        <div className="flex gap-1">
                            {product.colors.map((color, index) => (
                                <div
                                    key={index}
                                    className="w-4 h-4 rounded-full border border-gray-200"
                                    style={{ backgroundColor: color }}
                                />
                            ))}
                        </div>
                    </div>
                )}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
                        {product.originalPrice && (
                            <span className="text-lg text-gray-500 line-through">
                ${product.originalPrice}
              </span>
                        )}
                    </div>
                </div>
                <Button
                    className="w-full bg-black hover:bg-gray-800 text-white"
                    onClick={handleAddToCart}
                >
                    Купить
                </Button>
            </div>
        </div>
    );
}