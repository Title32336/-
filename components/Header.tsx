"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, Menu } from "lucide-react";
import CartSidebar from "./CartSidebar";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                        <Link href="/">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                cyber
                            </h1>
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-sm font-medium hover:text-blue-600 transition-colors">
                            Home
                        </Link>
                        <Link href="/catalog" className="text-sm font-medium hover:text-blue-600 transition-colors">
                            Catalog
                        </Link>
                        <Link href="/about" className="text-sm font-medium hover:text-blue-600 transition-colors">
                            About
                        </Link>
                        <Link href="/contact" className="text-sm font-medium hover:text-blue-600 transition-colors">
                            Contact
                        </Link>
                    </nav>
                    <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Поиск товаров..."
                                className="pl-10 bg-gray-50 border-0 focus:bg-white"
                            />
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Search className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <User className="h-5 w-5" />
                        </Button>
                        <CartSidebar />
                    </div>
                </div>
            </div>
        </header>
    );
}