import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useAppContext } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

const calculateDiscount = (comparePrice?: number, sellingPrice?: number) => {
    if (!comparePrice || !sellingPrice || comparePrice <= sellingPrice) return 0;
    return Math.round(((comparePrice - sellingPrice) / comparePrice) * 100);
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, showToast } = useAppContext();
  const discount = calculateDiscount(product.comparePrice, product.sellingPrice);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`${product.name} added to cart!`, 'success');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group animate-fadeIn border border-gray-100 flex flex-col">
      <Link to={`/product/${product.id}`} className="block w-full p-4 text-center flex flex-col items-center flex-grow">
          <div className="relative w-full h-48 mb-4">
            <img src={product.imageUrls[0]} alt={product.name} className="w-full h-full object-contain" />
            {discount > 0 && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {discount}% OFF
                </div>
            )}
          </div>
          <h3 className="text-lg font-bold text-accent h-14">{product.name}</h3>
          <div className="my-2 flex flex-col items-center">
             <div className="flex items-baseline gap-2">
                {product.comparePrice && product.comparePrice > product.sellingPrice && (
                    <span className="text-lg text-gray-500 line-through">₹{product.comparePrice.toLocaleString('en-IN')}</span>
                )}
                <p className="text-2xl font-poppins font-semibold text-text-dark">
                    ₹{product.sellingPrice.toLocaleString('en-IN')}
                </p>
            </div>
             <div className="mt-2 text-sm font-semibold">
                {product.deliveryCost === 0 ? (
                    <span className="text-green-600">✅ Free Delivery</span>
                ) : (
                    <span className="text-gray-600">🚚 Delivery: ₹{product.deliveryCost}</span>
                )}
            </div>
          </div>
      </Link>
      <div className="px-6 pb-6">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full bg-secondary text-accent font-bold py-3 px-4 rounded-xl hover:bg-yellow-500 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;