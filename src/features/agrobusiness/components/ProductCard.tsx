import React from 'react';
import { Product } from '../../../types';

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
    rating: number;
    reviewCount: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, rating, reviewCount }) => {
    const renderStars = (rating: number) => {
        if (reviewCount === 0) return null;
        return (
            <div className="flex items-center gap-1 mb-1 justify-center">
                <span className="text-xs text-[#2C2A26] font-medium mr-1">{rating.toFixed(1)}</span>
                <svg className="w-3 h-3 text-[#2C2A26]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-[10px] text-[#A8A29E] ml-1">({reviewCount})</span>
            </div>
        );
    };

    return (
        <div className="group flex flex-col gap-6 cursor-pointer" onClick={() => onClick(product)}>
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#EBE7DE]">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110 sepia-[0.1]"
                />

                {/* Hover overlay with "Quick View" - minimalistic */}
                <div className="absolute inset-0 bg-[#2C2A26]/0 group-hover:bg-[#2C2A26]/5 transition-colors duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                        <span className="bg-white/90 backdrop-blur text-[#2C2A26] px-6 py-3 rounded-full text-xs uppercase tracking-widest font-medium">
                            Ver Detalhes
                        </span>
                    </div>
                </div>
            </div>

            <div className="text-center">
                <h3 className="text-2xl font-serif font-medium text-[#2C2A26] mb-1 group-hover:opacity-70 transition-opacity">{product.name}</h3>
                {reviewCount > 0 ? renderStars(rating) : <div className="h-5 mb-1"></div>}
                <p className="text-sm font-light text-[#5D5A53] mb-3 tracking-wide">{product.category}</p>
                <span className="text-sm font-medium text-[#2C2A26] block">R$ {product.price}</span>
            </div>
        </div>
    );
};

export default ProductCard;
