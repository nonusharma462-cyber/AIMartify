

import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { StarIcon, XIcon, UploadCloudIcon } from '../components/icons';
import { PlusIcon, MinusIcon } from '../components/icons';
import { Review } from '../types';
import '../types';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const calculateDiscount = (comparePrice?: number, sellingPrice?: number) => {
    if (!comparePrice || !sellingPrice || comparePrice <= sellingPrice) return 0;
    return Math.round(((comparePrice - sellingPrice) / comparePrice) * 100);
}

// Review Form Modal Component
const ReviewFormModal: React.FC<{
    onClose: () => void;
    onSubmit: (review: Omit<Review, 'id' | 'avatarUrl' | 'productId'>) => void;
}> = ({ onClose, onSubmit }) => {
    const [name, setName] = useState('');
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [videoUrl, setVideoUrl] = useState<string | undefined>(undefined);
    const [isUploading, setIsUploading] = useState(false);

    const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setIsUploading(true);
            try {
                const base64Url = await fileToBase64(file);
                setVideoUrl(base64Url);
            } catch (error) {
                console.error("Error converting video to Base64", error);
                alert("Failed to upload video. Please try again.");
            } finally {
                setIsUploading(false);
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) {
            alert('Please select a star rating.');
            return;
        }
        onSubmit({ name, rating, comment, videoUrl });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fadeIn">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
                    <XIcon className="w-6 h-6" />
                </button>
                <form onSubmit={handleSubmit} className="p-8">
                    <h2 className="text-2xl font-bold text-accent mb-6">Write a Review</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Your Name</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700">Rating</label>
                             <div className="flex items-center mt-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        onClick={() => setRating(star)}
                                        className="text-gray-300 hover:text-secondary"
                                    >
                                        <StarIcon className={`w-8 h-8 transition-colors ${(hoverRating || rating) >= star ? 'text-secondary' : 'text-gray-300'}`} />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700">Your Review</label>
                             <textarea value={comment} onChange={(e) => setComment(e.target.value)} required rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Add a review video (optional)</label>
                            {!videoUrl ? (
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                    <div className="space-y-1 text-center">
                                        <UploadCloudIcon className="mx-auto h-12 w-12 text-gray-400" />
                                        <div className="flex text-sm text-gray-600">
                                            <label htmlFor="video-review-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-teal-700">
                                                <span>Upload a video</span>
                                                <input id="video-review-upload" name="video-review-upload" type="file" className="sr-only" accept="video/*" onChange={handleVideoUpload} disabled={isUploading} />
                                            </label>
                                        </div>
                                        <p className="text-xs text-gray-500">{isUploading ? 'Uploading...' : 'MP4, MOV up to 10MB'}</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-2 relative">
                                    <video src={videoUrl} controls className="w-full h-auto rounded-md" />
                                    <button
                                        type="button"
                                        onClick={() => setVideoUrl(undefined)}
                                        className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full"
                                    >
                                        <XIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">Submit Review</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { products, categories, addToCart, showToast, reviews, addReview, bundleOffers } = useAppContext();
    const navigate = useNavigate();
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
    
    const product = products.find(p => p.id === Number(id));

    const productReviews = reviews.filter(r => r.productId === product?.id);

    const [quantity, setQuantity] = useState(1);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const category = categories.find(c => c.id === product?.categoryId);
    const discount = product ? calculateDiscount(product.comparePrice, product.sellingPrice) : 0;
    const bundle = bundleOffers.find(b => b.id === product?.bundleOfferId);

    if (!product) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h1 className="text-3xl font-bold">Product not found</h1>
                <Link to="/shop" className="text-primary mt-4 inline-block">Back to Shop</Link>
            </div>
        );
    }
    
    const handleBuyNow = () => {
        addToCart(product, quantity);
        navigate('/checkout');
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        showToast(`${product.name} added to cart!`, 'success');
    };

    const handleReviewSubmit = (reviewData: Omit<Review, 'id' | 'avatarUrl' | 'productId'>) => {
        if (product) {
            addReview(product.id, reviewData);
            showToast("Thank you for your review!", 'success');
            setIsReviewModalOpen(false);
        }
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
             {isReviewModalOpen && (
                <ReviewFormModal
                    onClose={() => setIsReviewModalOpen(false)}
                    onSubmit={handleReviewSubmit}
                />
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Product Media */}
                <div className="space-y-4">
                    <div className="w-full aspect-square rounded-lg shadow-lg overflow-hidden flex items-center justify-center bg-gray-50">
                        <img src={product.imageUrls[selectedImageIndex]} alt={product.name} className="w-full h-full object-cover"/>
                    </div>

                    {/* Image Thumbnail Gallery */}
                    {product.imageUrls.length > 1 && (
                        <div className="flex justify-center gap-2">
                            {product.imageUrls.map((url, index) => (
                                <button key={index} onClick={() => setSelectedImageIndex(index)} className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${selectedImageIndex === index ? 'border-primary' : 'border-transparent'}`}>
                                    <img src={url} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div>
                    <span className="text-primary font-semibold">{category?.name || 'Uncategorized'}</span>
                    <h1 className="text-4xl font-extrabold text-accent mt-2 mb-4 font-poppins">{product.name}</h1>
                    
                    <div className="flex items-center gap-4 mb-6">
                         <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-secondary' : 'text-gray-300'}`} />
                            ))}
                            <span className="text-sm text-gray-500 ml-2">{product.rating} stars</span>
                        </div>
                        <span className={`px-3 py-1 text-sm rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                    </div>

                    <p className="text-lg text-text-light mb-6">{product.shortDescription}</p>

                    <div className="bg-light-teal p-4 rounded-lg mb-6">
                        <div className="flex items-baseline gap-3 mb-2">
                            {discount > 0 && product.comparePrice && (
                                <span className="text-2xl text-gray-500 line-through">₹{product.comparePrice.toLocaleString('en-IN')}</span>
                            )}
                            <p className="text-4xl font-bold text-primary">₹{product.sellingPrice.toLocaleString('en-IN')}</p>
                            {discount > 0 && (
                                <span className="text-lg font-bold text-green-600">{discount}% OFF</span>
                            )}
                        </div>
                        <div className="text-md font-semibold">
                            {product.deliveryCost === 0 ? (
                                <span className="text-green-700">✅ Free Delivery</span>
                            ) : (
                                <span className="text-gray-700">🚚 Delivery Charge: ₹{product.deliveryCost}</span>
                            )}
                        </div>
                    </div>

                    {bundle && (
                        <div className="bg-yellow-100 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded-r-lg mb-6">
                            <p className="font-bold">✨ {bundle.description}!</p>
                        </div>
                    )}


                    {/* Quantity Selector */}
                    <div className="flex items-center gap-4 mb-4">
                        <p className="font-semibold text-lg text-gray-700">Quantity:</p>
                        <div className="flex items-center border rounded-lg">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 text-gray-600 hover:bg-gray-100 rounded-l-lg" aria-label="Decrease quantity"><MinusIcon className="w-5 h-5"/></button>
                            <span className="px-6 py-2 font-bold text-lg w-16 text-center" aria-live="polite">{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)} className="p-3 text-gray-600 hover:bg-gray-100 rounded-r-lg" aria-label="Increase quantity"><PlusIcon className="w-5 h-5"/></button>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
                        <button 
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className="w-full bg-secondary text-accent font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 hover:bg-yellow-500 disabled:bg-gray-400 disabled:cursor-not-allowed">
                            Add to Cart
                        </button>
                        <button 
                            onClick={handleBuyNow}
                            disabled={product.stock === 0}
                            className="w-full bg-accent text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 hover:bg-primary disabled:bg-gray-400 disabled:cursor-not-allowed">
                            Buy Now
                        </button>
                    </div>

                    {/* Detailed Description */}
                    <div className="border-t pt-8">
                        <h2 className="text-2xl font-bold text-accent mb-4">Product Details</h2>
                        <p className="text-text-light leading-relaxed whitespace-pre-line">{product.longDescription}</p>
                    </div>

                    {/* Product Video Section */}
                    {product.videoUrl && (
                        <div className="mt-8 border-t pt-8">
                            <h2 className="text-2xl font-bold text-accent mb-4">Watch Product Information Video</h2>
                            <div className="aspect-w-16 aspect-h-9">
                               <video src={product.videoUrl} controls className="w-full rounded-lg shadow-lg">
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Customer Reviews Section */}
            <div className="mt-16 border-t pt-12">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-accent font-poppins">Customer Reviews</h2>
                    <button onClick={() => setIsReviewModalOpen(true)} className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-opacity-90 transition-transform transform hover:scale-105">
                        Write a Review
                    </button>
                </div>
                <div className="space-y-8">
                    {productReviews.length > 0 ? (
                        productReviews.map(review => (
                            <div key={review.id} className="flex flex-col sm:flex-row gap-4 border-b pb-6 last:border-b-0">
                                <img src={review.avatarUrl} alt={review.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                                <div className="flex-grow">
                                    <h4 className="font-bold text-accent">{review.name}</h4>
                                    <div className="flex items-center my-1">
                                        {[...Array(5)].map((_, i) => (
                                            <StarIcon key={i} className={`w-4 h-4 ${i < review.rating ? 'text-secondary' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <p className="text-text-light">{review.comment}</p>
                                    {review.videoUrl && (
                                        <div className="mt-4">
                                            <video src={review.videoUrl} controls className="w-full max-w-sm rounded-lg shadow-md">
                                                Your browser does not support the video tag.
                                            </video>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-text-light text-center py-8">No reviews yet. Be the first to write one!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;