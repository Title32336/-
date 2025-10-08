"use client";

import {useState} from 'react';
import {Button} from '@/components/ui/button';
import ProductCard from './ProductCard';
import {products, categories} from '@/data/products';
import FeaturedProductCard from "@/components/FeaturedProductCard";

interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    rating?: number;
    reviews?: number;
    colors?: string[];
    isNew?: boolean;
    isSale?: boolean;
    description?: string;
}


const discountProducts: Product[] = [
    {
        id: 'disc1',
        name: 'Apple iPhone 14 Pro 128GB Gold (MQ083)',
        price: 1497,
        originalPrice: 1599,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&crop=center',
        category: 'Смартфоны',
        isSale: true,
    },
    {
        id: 'disc2',
        name: 'AirPods Max Silver Wireless Over-Ear Headphones',
        price: 549,
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop&crop=center',
        category: 'Аудио',
        isSale: true,
    },
    {
        id: 'disc3',
        name: 'Apple Watch Series 8 GPS + Cellular Aluminum',
        price: 399,
        image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop&crop=center',
        category: 'Носимые',
        isSale: true,
    },
    {
        id: 'disc4',
        name: 'Apple iPhone 14 Pro 128GB Deep Purple (MQ0G3)',
        price: 1499,
        originalPrice: 1599,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&crop=center',
        category: 'Смартфоны',
        isSale: true,
    },
];

export default function ProductGrid() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = selectedCategory === 'All'
        ? products.filter((product): product is Product => !!product && !!product.id)
        : products.filter(
            (product): product is Product => !!product && !!product.id && product.category === selectedCategory
        );

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Популярные товары
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Откройте для себя наши самые популярные продукты, выбранные миллионами покупателей по всему миру
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={selectedCategory === category ? "default" : "outline"}
                            onClick={() => setSelectedCategory(category)}
                            className={selectedCategory === category ? "bg-black hover:bg-gray-800" : ""}
                        >
                            {category === 'All' ? 'Все' : category}
                        </Button>
                    ))}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
                    <div className="text-center">
                        <div
                            className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">📱</span>
                        </div>
                        <h3 className="font-semibold text-gray-900">Смартфоны</h3>
                        <p className="text-sm text-gray-500">Новейшие модели</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">💻</span>
                        </div>
                        <h3 className="font-semibold text-gray-900">Ноутбуки</h3>
                        <p className="text-sm text-gray-500">Для работы и игр</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">🎧</span>
                        </div>
                        <h3 className="font-semibold text-gray-900">Аудио</h3>
                        <p className="text-sm text-gray-500">Качественный звук</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">🎮</span>
                        </div>
                        <h3 className="font-semibold text-gray-900">Игры</h3>
                        <p className="text-sm text-gray-500">Консоли и аксессуары</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl">⌚</span>
                        </div>
                        <h3 className="font-semibold text-gray-900">Носимые</h3>
                        <p className="text-sm text-gray-500">Умные устройства</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.length === 0 ? (
                        <p className="text-center text-gray-500 col-span-full">No products found in this category.</p>
                    ) : (
                        filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product}/>
                        ))
                    )}
                </div>

                <div className="w-full max-w-7xl mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <FeaturedProductCard
                            title="Popular Products"
                            description="Shop our most popular items, carefully selected based on customer reviews and satisfaction ratings."
                            image="https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop&crop=center"
                            buttonText="Shop Now"
                        />
                        <FeaturedProductCard
                            title="iPad Pro"
                            description="Experience the ultimate tablet with M2 chip, Liquid Retina display, and all-day battery life for professionals."
                            image="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop&crop=center"
                            buttonText="Shop Now"
                        />
                        <FeaturedProductCard
                            title="Samsung Galaxy"
                            description="Discover the latest Galaxy smartphones with advanced camera systems, stunning displays, and premium design."
                            image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&crop=center"
                            buttonText="Shop Now"
                        />
                        <FeaturedProductCard
                            title="MacBook Pro"
                            description="Supercharged by M3 Pro and M3 Max chips for demanding workflows. Built for professionals who push limits."
                            image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop&crop=center"
                            buttonText="Shop Now"
                            variant="dark"
                        />
                    </div>
                </div>

                <div className="w-full max-w-7xl mx-auto px-4 py-12">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Discounts up to 50%</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {discountProducts.map((product) => (
                            <ProductCard key={product.id} product={product}/>
                        ))}
                    </div>
                </div>


                <div className="w-full max-w-7xl mx-auto px-4 py-12">
                    <div className="relative overflow-hidden rounded-2xl bg-gray-900 min-h-[400px]">
                        <img
                            src="/942b063efe4f8cf2ecc828f4183bd3b7d2d0cac5.png"
                            alt="Background"
                            className="absolute inset-0 w-full h-full object-cover opacity-40"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-800/70 to-gray-900/80"></div>

                        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center py-20 px-8 min-h-[400px]">
                            <h2 className="text-6xl font-light text-white mb-2">
                                Big Summer <span className="font-bold">Sale</span>
                            </h2>
                            <p className="text-gray-300 text-sm mb-8">
                                Commodo fames vitae vitae leo macros in. Eu consequent.
                            </p>
                            <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-12 py-3 rounded-md transition-all duration-300 font-medium">
                                Shop Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}