import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface FeaturedProductCardProps {
    title: string;
    description: string;
    image: string;
    buttonText?: string;
    variant?: 'light' | 'dark';
}

export default function FeaturedProductCard({
                                                title,
                                                description,
                                                image,
                                                buttonText = "Shop Now",
                                                variant = 'light'
                                            }: FeaturedProductCardProps) {
    return (
        <Card className={`group relative overflow-hidden ${
            variant === 'dark' ? 'bg-gray-900 text-white' : 'bg-white'
        } hover:shadow-lg transition-all duration-300`}>
            <CardContent className="p-6">
                <div className="flex flex-col h-full">
                    {/* Product Image */}
                    <div className="relative aspect-square mb-4 overflow-hidden rounded-lg">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                        <div>
                            <h3 className={`text-xl font-bold mb-2 ${
                                variant === 'dark' ? 'text-white' : 'text-gray-900'
                            }`}>
                                {title}
                            </h3>
                            <p className={`text-sm leading-relaxed mb-4 ${
                                variant === 'dark' ? 'text-gray-300' : 'text-gray-600'
                            }`}>
                                {description}
                            </p>
                        </div>

                        <Button
                            variant={variant === 'dark' ? 'secondary' : 'outline'}
                            className={`w-full ${
                                variant === 'dark'
                                    ? 'bg-white text-gray-900 hover:bg-gray-100'
                                    : 'border-gray-300 hover:bg-gray-50'
                            }`}
                        >
                            {buttonText}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}