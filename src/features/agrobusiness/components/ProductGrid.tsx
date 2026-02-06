import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product, Review } from '../../../types';
import ProductCard from './ProductCard';

const categories = ['Todos', 'Sementes', 'Insumos', 'Tecnologia', 'Máquinas'];

interface ProductGridProps {
    onProductClick: (product: Product) => void;
    reviews: Review[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick, reviews }) => {
    const [activeCategory, setActiveCategory] = useState('Todos');

    const filteredProducts = useMemo(() => {
        if (activeCategory === 'Todos') return PRODUCTS;
        return PRODUCTS.filter(p => p.category === activeCategory);
    }, [activeCategory]);

    const getProductStats = (productId: string) => {
        const productReviews = reviews.filter(r => r.productId === productId);
        if (productReviews.length === 0) return { rating: 0, count: 0 };

        const sum = productReviews.reduce((acc, curr) => acc + curr.rating, 0);
        const avg = sum / productReviews.length;
        return { rating: avg, count: productReviews.length };
    };

    return (
        <section id="products" className="py-16 md:py-32 px-4 sm:px-6 md:px-12 bg-[#F5F2EB]">
            <div className="max-w-[1800px] mx-auto">

                {/* Header Area */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-24 space-y-6 md:space-y-8">
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-[#2C2A26]">A Coleção</h2>

                    {/* Minimal Filter */}
                    <div className="flex flex-wrap justify-center gap-8 pt-4 border-t border-[#D6D1C7]/50 w-full max-w-2xl">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-sm uppercase tracking-widest pb-1 border-b transition-all duration-300 ${activeCategory === cat
                                    ? 'border-[#2C2A26] text-[#2C2A26]'
                                    : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Large Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
                    {filteredProducts.map(product => {
                        const stats = getProductStats(product.id);
                        return (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onClick={onProductClick}
                                rating={stats.rating}
                                reviewCount={stats.count}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
