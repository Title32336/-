import Image from "next/image";
import {Button} from '@/components/ui/button';
import {ArrowRight} from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative bg-black text-white overflow-hidden">
            <div className="container mx-auto px-4 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
                                iPhone 14
                                <span
                                    className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Pro
                </span>
                            </h2>
                            <p className="text-xl text-gray-300 max-w-md">
                                Создан для профессионалов. Революционная камера Pro. Невероятная производительность.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="bg-fuchsia-400 text-black hover:bg-gray-100">
                                Купить сейчас
                                <ArrowRight className="ml-2 h-4 w-4"/>
                            </Button>
                            <Button size="lg" variant="outline"
                                    className="bg-fuchsia-400 text-black  hover:bg-gray-100">
                                Узнать больше
                            </Button>
                        </div>
                    </div>


                    <div className="relative">
                        <div className="relative z-10 aspect-[16/9]">
                            <Image
                                src="/maxresdefault.jpg"
                                alt="iPhone 14 Pro"
                                fill
                                className="object-contain drop-shadow-2xl"
                            />
                        </div>

                        <div
                            className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-3xl"></div>
                        <div
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pb-20">
                <div className="grid md:grid-cols-3 gap-6">
                    <div
                        className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 transition-transform">
                        <h3 className="text-2xl font-bold mb-2">PlayStation 5</h3>
                        <p className="text-gray-300 mb-4">Невероятно мощная консоль нового поколения</p>
                        <Button variant="outline" size="sm"
                                className="border-white text-black hover:bg-white hover:text-black">
                            Смотреть
                        </Button>
                    </div>

                    <div
                        className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-6 hover:scale-105 transition-transform">
                        <h3 className="text-2xl font-bold mb-2">MacBook Air</h3>
                        <p className="text-gray-300 mb-4">Невероятно тонкий. Невероятно мощный.</p>
                        <Button variant="outline" size="sm"
                                className="border-white text-black hover:bg-white hover:text-black">
                            Смотреть
                        </Button>
                    </div>

                    <div
                        className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl p-6 hover:scale-105 transition-transform">
                        <h3 className="text-2xl font-bold mb-2">AirPods Pro</h3>
                        <p className="text-gray-300 mb-4">Магия звука. Теперь еще лучше.</p>
                        <Button variant="outline" size="sm"
                                className="border-white text-black hover:bg-white hover:text-black">
                            Смотреть
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}