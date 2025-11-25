import React, { useState, useEffect, useCallback } from 'react';
import { Banner } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface BannerSliderProps {
    banners: Banner[];
}

const BannerSlider: React.FC<BannerSliderProps> = ({ banners }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToPrevious = useCallback(() => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? banners.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, banners.length]);

    const goToNext = useCallback(() => {
        const isLastSlide = currentIndex === banners.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, banners.length]);

    useEffect(() => {
        const timer = setTimeout(() => {
            goToNext();
        }, 3000); // Rotate every 3 seconds

        return () => clearTimeout(timer);
    }, [currentIndex, goToNext]);

    if (!banners || banners.length === 0) {
        return null;
    }

    return (
        <div className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] rounded-xl shadow-lg overflow-hidden group bg-gray-200">
            {/* Slides */}
            {banners.map((banner, index) => (
                <div
                    key={banner.id}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                        index === currentIndex ? 'opacity-100 z-10' : 'opacity-0'
                    }`}
                >
                    <img
                        src={banner.imageUrl}
                        alt={banner.caption || `Banner ${index + 1}`}
                        className="w-full h-full object-cover"
                    />
                    {/* Caption Overlay */}
                    {banner.caption && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center p-8">
                            <h2 className="text-white text-2xl md:text-4xl font-bold text-center font-poppins">
                                {banner.caption}
                            </h2>
                        </div>
                    )}
                </div>
            ))}

            {/* Navigation Arrows */}
            <button
                onClick={goToPrevious}
                className="absolute top-1/2 -translate-y-1/2 left-4 z-20 bg-white/50 text-gray-800 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Previous slide"
            >
                <ChevronLeftIcon className="w-6 h-6" />
            </button>
            <button
                onClick={goToNext}
                className="absolute top-1/2 -translate-y-1/2 right-4 z-20 bg-white/50 text-gray-800 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Next slide"
            >
                <ChevronRightIcon className="w-6 h-6" />
            </button>
            
            {/* Dot Indicators */}
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors ${
                            index === currentIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default BannerSlider;