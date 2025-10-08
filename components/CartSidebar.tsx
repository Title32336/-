"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Plus, Minus, X, Truck, CreditCard, Check } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useState, useEffect } from "react";

export default function CartSidebar() {
    const { items, updateQuantity, removeFromCart, getTotalItems, getTotalPrice } = useCart();
    const [isClient, setIsClient] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [shippingInfo, setShippingInfo] = useState({ address: "", city: "", postalCode: "" });
    const [paymentInfo, setPaymentInfo] = useState({ cardNumber: "", expiry: "", cvv: "" });

    useEffect(() => {
        setIsClient(true);
    }, []);

    const totalItems = isClient ? getTotalItems() : 0;
    const totalPrice = isClient ? getTotalPrice().toFixed(2) : "0.00";

    const handleNextStep = () => setCurrentStep((prev) => prev + 1);
    const handlePrevStep = () => setCurrentStep((prev) => prev - 1);
    const handlePlaceOrder = () => {
        // Simulate order placement (e.g., API call or local state update)
        console.log("Order placed:", { items, shippingInfo, paymentInfo });
        setCurrentStep(4); // Move to confirmation step
        // Reset cart and state after confirmation (optional)
         setTimeout(() => {
           setCurrentStep(1);
           // Clear cart logic here if needed
         }, 2000);
    };

    const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
    };

    const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
    };

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {isClient && totalItems > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-blue-600 hover:bg-blue-700">
                            {totalItems}
                        </Badge>
                    )}
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                        {currentStep === 1 && <ShoppingCart className="h-5 w-5" />}
                        {currentStep === 2 && <Truck className="h-5 w-5" />}
                        {currentStep === 3 && <CreditCard className="h-5 w-5" />}
                        {currentStep === 4 && <Check className="h-5 w-5" />}
                        {currentStep === 1 && "Корзина"}
                        {currentStep === 2 && "Доставка"}
                        {currentStep === 3 && "Оплата"}
                        {currentStep === 4 && "Подтверждение"}
                        {` (${isClient ? totalItems : 0})`}
                    </SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex-1 overflow-y-auto">
                    {currentStep === 1 && isClient && (
                        <>
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-64 text-center">
                                    <ShoppingCart className="h-12 w-12 text-gray-300 mb-4" />
                                    <p className="text-gray-500">Ваша корзина пуста</p>
                                    <p className="text-sm text-gray-400 mt-2">Добавьте товары для покупки</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-16 h-16 object-contain bg-gray-50 rounded"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-medium text-sm truncate">{item.name}</h4>
                                                <p className="text-sm text-gray-500">{item.category}</p>
                                                <div className="flex items-center justify-between mt-2">
                                                    <span className="font-semibold">${item.price}</span>
                                                    <div className="flex items-center gap-2">
                                                        <Button
                                                            size="icon"
                                                            variant="outline"
                                                            className="h-8 w-8"
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        >
                                                            <Minus className="h-3 w-3" />
                                                        </Button>
                                                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                                                        <Button
                                                            size="icon"
                                                            variant="outline"
                                                            className="h-8 w-8"
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        >
                                                            <Plus className="h-3 w-3" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                className="h-8 w-8 text-gray-400 hover:text-red-500"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                    {currentStep === 2 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Информация о доставке</h3>
                            <input
                                type="text"
                                name="address"
                                placeholder="Адрес"
                                value={shippingInfo.address}
                                onChange={handleShippingChange}
                                className="w-full p-2 border rounded"
                            />
                            <input
                                type="text"
                                name="city"
                                placeholder="Город"
                                value={shippingInfo.city}
                                onChange={handleShippingChange}
                                className="w-full p-2 border rounded"
                            />
                            <input
                                type="text"
                                name="postalCode"
                                placeholder="Почтовый индекс"
                                value={shippingInfo.postalCode}
                                onChange={handleShippingChange}
                                className="w-full p-2 border rounded"
                            />
                        </div>
                    )}
                    {currentStep === 3 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Информация об оплате</h3>
                            <input
                                type="text"
                                name="cardNumber"
                                placeholder="Номер карты"
                                value={paymentInfo.cardNumber}
                                onChange={handlePaymentChange}
                                className="w-full p-2 border rounded"
                            />
                            <input
                                type="text"
                                name="expiry"
                                placeholder="Срок действия (MM/YY)"
                                value={paymentInfo.expiry}
                                onChange={handlePaymentChange}
                                className="w-full p-2 border rounded"
                            />
                            <input
                                type="text"
                                name="cvv"
                                placeholder="CVV"
                                value={paymentInfo.cvv}
                                onChange={handlePaymentChange}
                                className="w-full p-2 border rounded"
                            />
                        </div>
                    )}
                    {currentStep === 4 && (
                        <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                            <Check className="h-12 w-12 text-green-500" />
                            <h3 className="text-lg font-semibold">Заказ оформлен!</h3>
                            <p className="text-gray-500">Спасибо за покупку. Ваш заказ будет доставлен по адресу: {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.postalCode}.</p>
                            <p className="text-gray-500">Общая сумма: ${totalPrice}</p>
                            <Button onClick={() => setCurrentStep(1)}>Вернуться в корзину</Button>
                        </div>
                    )}
                </div>
                {currentStep < 4 && isClient && items.length > 0 && (
                    <div className="border-t pt-4 mt-4">
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                                <span>Подытог:</span>
                                <span>${totalPrice}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Доставка:</span>
                                <span>Бесплатно</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-semibold">
                                <span>Итого:</span>
                                <span>${totalPrice}</span>
                            </div>
                        </div>
                        {currentStep === 1 && (
                            <Button className="w-full bg-black hover:bg-gray-800" onClick={handleNextStep}>
                                Оформить заказ
                            </Button>
                        )}
                        {currentStep === 2 && (
                            <Button
                                className="w-full bg-black hover:bg-gray-800"
                                onClick={handleNextStep}
                                disabled={!shippingInfo.address || !shippingInfo.city || !shippingInfo.postalCode}
                            >
                                Перейти к оплате
                            </Button>
                        )}
                        {currentStep === 3 && (
                            <Button
                                className="w-full bg-black hover:bg-gray-800"
                                onClick={handlePlaceOrder}
                                disabled={!paymentInfo.cardNumber || !paymentInfo.expiry || !paymentInfo.cvv}
                            >
                                Подтвердить заказ
                            </Button>
                        )}
                        {currentStep > 1 && currentStep < 4 && (
                            <Button variant="outline" className="w-full mt-2" onClick={handlePrevStep}>
                                Назад
                            </Button>
                        )}
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}