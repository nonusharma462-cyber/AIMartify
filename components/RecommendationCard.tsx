import React from 'react';
import { Link } from 'react-router-dom';
import { AIRecommendation } from '../types';
import { useAppContext } from '../context/AppContext';
import { StarIcon } from './icons';

interface RecommendationCardProps {
    recommendation: AIRecommendation;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
    const { addToCart, showToast } = useAppContext();
    const { product } = recommendation;

    if (!product) {
        return (
            <div className="bg-white p-4 rounded-lg shadow-md border border-red-200">
                <p className="text-red-600">Error: Could not load details for product "{recommendation.productName}".</p>
            </div>
        );
    }
    
    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
        showToast(`${product.name} added to cart!`, 'success');
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200/80 transition-shadow hover:shadow-xl">
            <div className="flex flex-col sm:flex-row gap-4">
                <Link to={`/product/${product.id}`} className="flex-shrink-0">
                    <img src={product.imageUrls[0]} alt={product.name} className="w-full sm:w-32 h-32 object-cover rounded-md" />
                </Link>
                <div className="flex-grow">
                    <div className="flex justify-between items-start">
                        <div>
                            <Link to={`/product/${product.id}`} className="font-bold text-accent text-lg hover:text-primary">{product.name}</Link>
                            <p className="text-sm text-gray-500">{product.shortDescription}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                            <p className="text-xl font-bold text-primary">₹{product.sellingPrice.toLocaleString('en-IN')}</p>
                            <div className="flex items-center justify-end">
                                <StarIcon className="w-4 h-4 text-secondary" />
                                <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                            </div>
                        </div>
                    </div>
                     <div className="mt-2 text-xs font-semibold p-2 bg-green-50 text-green-800 rounded-md border border-green-200">
                        <span className="font-bold">Why it fits:</span> {recommendation.reasoning} 
                        <span className="italic text-green-700/80"> (Matched: {recommendation.matchedFields.join(', ')})</span>
                    </div>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-bold text-gray-700 mb-1">How to Use</h4>
                    <p><strong>Dose:</strong> {recommendation.howToUse}</p>
                    <p><strong>Frequency:</strong> {recommendation.frequency}</p>
                    <p><strong>Duration:</strong> {recommendation.duration}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                     <h4 className="font-bold text-gray-700 mb-1">Key Ingredients</h4>
                     <p className="text-gray-600">{product.ingredients.join(', ')}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                     <h4 className="font-bold text-gray-700 mb-1">Benefits</h4>
                     <ul className="list-disc list-inside text-gray-600">
                        {recommendation.benefits.map((b, i) => <li key={i}>{b}</li>)}
                     </ul>
                </div>
                 <div className="bg-gray-50 p-3 rounded-lg">
                     <h4 className="font-bold text-gray-700 mb-1">Possible Side Effects</h4>
                     <p className="text-gray-600">{recommendation.sideEffects.join(', ') || 'None listed. Follow label instructions.'}</p>
                </div>
            </div>
             <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <Link to={`/product/${product.id}`} className="flex-1 text-center bg-white border border-secondary text-accent font-bold py-2 px-4 rounded-lg hover:bg-secondary/20 transition-colors">
                    View Details
                </Link>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-secondary text-accent font-bold py-2 px-4 rounded-lg hover:bg-yellow-500 transition-colors"
                >
                    Add to Cart
                </button>
            </div>

        </div>
    );
};

export default RecommendationCard;
