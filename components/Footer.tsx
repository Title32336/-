import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';


export default function Footer() {
    return (
        <footer className="bg-black text-white">
            {/* Newsletter Section */}
            <div className="border-b border-gray-800">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-2xl mx-auto text-center">
                        <h3 className="text-3xl font-bold mb-4">
                            Большая летняя распродажа
                        </h3>
                        <p className="text-gray-300 mb-8">
                            Подпишитесь на нашу рассылку и получите скидку 20% на первую покупку
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <Input
                                placeholder="Введите ваш email"
                                className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-400"
                            />
                            <Button className="bg-white text-black hover:bg-gray-100">
                                Подписаться
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h4 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            cyber
                        </h4>
                        <p className="text-gray-300">
                            Мы стремимся предоставить лучшие технологические продукты для улучшения вашей жизни.
                        </p>
                        <div className="flex space-x-4">
                            <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                                <FaFacebook className="h-5 w-5" />
                            </Button>
                            <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                                <FaTwitter className="h-5 w-5" />
                            </Button>
                            <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                                <FaInstagram className="h-5 w-5" />
                            </Button>
                            <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                                <FaYoutube className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h5 className="text-lg font-semibold">Сервисы</h5>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-white transition-colors">Бонусная программа</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Подарочные карты</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Кредит и рассрочка</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Обслуживание и ремонт</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Доставка</a></li>
                        </ul>
                    </div>

                    {/* Assistance */}
                    <div className="space-y-4">
                        <h5 className="text-lg font-semibold">Помощь покупателю</h5>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-white transition-colors">Найти магазин</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Статус заказа</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Доставка и возврат</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Размеры</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Связаться с нами</a></li>
                        </ul>
                    </div>

                    {/* About */}
                    <div className="space-y-4">
                        <h5 className="text-lg font-semibold">О компании</h5>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-white transition-colors">Новости</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Карьера</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Инвесторы</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Устойчивое развитие</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm">
                            © 2024 cyber. Все права защищены.
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Политика конфиденциальности
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Условия использования
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                                Файлы cookie
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}