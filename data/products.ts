export interface Product {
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

export const products: Product[] = [
    {
        id: "1",
        name: "iPhone 14 Pro",
        price: 999,
        originalPrice: 1099,
        image: "/iPhone_14_Pro.jpg",
        category: "Смартфоны",
        rating: 4.8,
        reviews: 1247,
        colors: ["#1a1a1a", "#c9b037", "#e8e8e8", "#674ea7"],
        isNew: true,
        description: "Мощный смартфон с профессиональной камерой 48 МП, чипом A16 Bionic и прочным керамическим щитом. Идеален для фото и видео.",
    },
    {
        id: "2",
        name: "PlayStation 5",
        price: 499,
        image: "/orig.jpg",
        category: "Игры",
        rating: 4.7,
        reviews: 892,
        isNew: true,
        description: "Консоль нового поколения с графикой 4K, SSD и обратной совместимостью с PS4. Отличный выбор для геймеров.",
    },
    {
        id: "3",
        name: "MacBook Air",
        price: 1199,
        image: "/macbook-pro-14-m2-max.jpg",
        category: "Ноутбуки",
        rating: 4.9,
        reviews: 567,
        description: "Тонкий и легкий ноутбук с чипом M2, до 18 часов автономной работы и потрясающим Retina-дисплеем.",
    },
    {
        id: "4",
        name: "AirPods Pro",
        price: 249,
        image: "/98dd4994905599.Y3JvcCwxMzgwLDEwODAsMjcwLDA.jpg",
        category: "Аудио",
        rating: 4.6,
        reviews: 1834,
        description: "Беспроводные наушники с активным шумоподавлением и адаптивным эквалайзером для качественного звука.",
    },
    {
        id: "5",
        name: "Apple Watch Series 8",
        price: 399,
        image: "/81yh+a8AM3L.jpg",
        category: "Носимые",
        rating: 4.5,
        reviews: 723,
        description: "Умные часы с датчиком температуры, ЭКГ и улучшенной батареей для отслеживания здоровья.",
    },
    {
        id: "6",
        name: "Samsung Galaxy S23",
        price: 799,
        image: "/cnpjk85bl7rj55mg6dfg.jpg",
        category: "Смартфоны",
        rating: 4.4,
        reviews: 456,
        description: "Флагманский смартфон с камерой 50 МП, чипом Snapdragon 8 Gen 2 и ярким AMOLED-дисплеем.",
    },
    {
        id: "7",
        name: "iPad Pro",
        price: 1099,
        image: "/orig1.jpg",
        category: "Планшеты",
        rating: 4.8,
        reviews: 334,
        description: "Профессиональный планшет с чипом M2, поддержкой Apple Pencil и Liquid Retina дисплеем.",
    },
    {
        id: "8",
        name: "Sony WH-1000XM4",
        price: 349,
        image: "/image.jpg",
        category: "Аудио",
        rating: 4.7,
        reviews: 892,
        description: "Наушники с лучшим шумоподавлением, 30 часами автономной работы и поддержкой голосовых ассистентов.",
    },
];

export const categories = [
    "All",
    "Смартфоны",
    "Ноутбуки",
    "Планшеты",
    "Аудио",
    "Игры",
    "Носимые",
];