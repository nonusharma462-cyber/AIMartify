import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { DUMMY_REVIEWS } from '../constants';
import { QuoteIcon, StarIcon } from '../components/icons';
import '../types';

const HomePage: React.FC = () => {
    const { products } = useAppContext();
    const topProducts = products.slice(0, 3);
    
    const rotatingWords = ['Shopping.', 'Living.', 'Wellness.'];
    const [wordIndex, setWordIndex] = useState(0);
    const [animationClass, setAnimationClass] = useState('animate-wordFadeIn');

    useEffect(() => {
        const intervalId = setInterval(() => {
            setAnimationClass('animate-wordFadeOut');
            setTimeout(() => {
                setWordIndex(prevIndex => (prevIndex + 1) % rotatingWords.length);
                setAnimationClass('animate-wordFadeIn');
            }, 400); // Corresponds to animation duration in index.html
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    const features = [
        {
            stat: '1 Lakh+',
            description: 'Medicines & Products',
            imageUrl: 'https://images.unsplash.com/photo-1585435557343-3c90278f6ba0?q=80&w=800&auto=format&fit=crop'
        },
        {
            stat: '50,000+',
            description: 'Happy Customers',
            imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop'
        },
        {
            stat: '24/7',
            description: 'Dedicated Support',
            imageUrl: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=800&auto=format&fit=crop'
        },
        {
            stat: '100%',
            description: 'Genuine Products',
            imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=800&auto=format&fit=crop'
        }
    ];

    // Carousel state for the first feature card
    const carouselImages = products.slice(0, 4).map(p => p.imageUrls[0]);
    const [carouselImageIndex, setCarouselImageIndex] = useState(0);

    useEffect(() => {
        if (carouselImages.length > 1) {
            const carouselInterval = setInterval(() => {
                setCarouselImageIndex(prevIndex => (prevIndex + 1) % carouselImages.length);
            }, 3000); // Change image every 3 seconds

            return () => clearInterval(carouselInterval);
        }
    }, [carouselImages.length]);


    return (
        <div className="animate-fadeIn">
            {/* Hero & Top Products Section */}
            <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-12 pb-16">
                <div className="relative container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-center lg:text-left">
                            <h1 className="text-5xl md:text-6xl font-extrabold font-poppins text-accent tracking-tight leading-tight min-h-[168px] md:min-h-[192px]">
                                Smart Health.
                                <br/>
                                Smarter <span key={wordIndex} className={`inline-block text-primary ${animationClass}`}>{rotatingWords[wordIndex]}</span>
                            </h1>
                            
                            <div className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                                <Link to="/shop" className="bg-primary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
                                    Shop Now
                                </Link>
                                <Link to="/ai-search" className="bg-white hover:bg-gray-100 border border-gray-300 text-accent font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
                                    Explore with AI
                                </Link>
                            </div>
                        </div>

                        {/* Right Graphic */}
                        <div className="hidden lg:flex justify-center items-center h-96">
                             <img 
                                src={products[1].imageUrls[0]} 
                                alt="Featured Product" 
                                className="max-h-full max-w-full object-contain animate-floatUpDown"
                            />
                        </div>
                    </div>

                     {/* Top Selling Products */}
                    <div className="mt-20">
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {topProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Why Choose Us Section is now outside the main blurred card for better visual separation */}
            <section className="bg-white py-16 sm:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-accent font-poppins">Why Choose AIMartify?</h2>
                        <p className="mt-4 text-lg text-text-light max-w-2xl mx-auto">
                            We provide a seamless and trustworthy experience for all your health and wellness needs.
                        </p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="group relative overflow-hidden rounded-xl shadow-lg animate-fadeIn h-80" style={{ animationDelay: `${index * 100}ms` }}>
                                {index === 0 ? (
                                    <>
                                        {carouselImages.map((imgUrl, imgIndex) => (
                                            <img
                                                key={imgIndex}
                                                src={imgUrl}
                                                alt={`Product showcase ${imgIndex + 1}`}
                                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                                                    carouselImageIndex === imgIndex ? 'opacity-100' : 'opacity-0'
                                                }`}
                                            />
                                        ))}
                                    </>
                                ) : (
                                    <img src={feature.imageUrl} alt={feature.description} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <h3 className="text-4xl font-bold font-poppins">{feature.stat}</h3>
                                    <p className="mt-1 text-lg">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Testimonials Section */}
            <section className="bg-light-teal py-16 sm:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-accent font-poppins">Trusted by Thousands</h2>
                        <p className="mt-4 text-lg text-text-light max-w-2xl mx-auto">
                           See what our satisfied customers have to say about their experience.
                        </p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {DUMMY_REVIEWS.map(review => (
                            <div key={review.id} className="bg-white p-8 rounded-xl shadow-lg relative transform hover:-translate-y-2 transition-transform duration-300">
                                <QuoteIcon className="absolute top-4 left-4 h-10 w-10 text-primary/10" />
                                <div className="relative z-10">
                                    <div className="flex items-center mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <StarIcon key={i} className={`w-5 h-5 ${i < review.rating ? 'text-secondary' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <p className="text-text-light italic mb-6">"{review.comment}"</p>
                                    <div className="flex items-center">
                                        <img src={review.avatarUrl} alt={review.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                                        <div>
                                            <h4 className="font-bold text-accent">{review.name}</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;