import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { SearchIcon } from '../components/icons';
import { Product } from '../types';

const ShopPage: React.FC = () => {
    const { products, categories } = useAppContext();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'All'>('All');
    
    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products.filter(p => p.status === 'Active');

        if (selectedCategoryId !== 'All') {
            filtered = filtered.filter(p => p.categoryId === selectedCategoryId);
        }

        if (searchTerm) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }
        
        // Default sort by popularity
        return [...filtered].sort((a, b) => b.rating - a.rating);

    }, [products, searchTerm, selectedCategoryId]);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-extrabold text-center text-accent mb-4 font-poppins">Our Products</h1>
            <p className="text-center text-lg text-text-light mb-12 max-w-2xl mx-auto">
                Explore our curated selection of high-quality medical and wellness products.
            </p>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12">
                 <div
                    onClick={() => setSelectedCategoryId('All')}
                    className="flex flex-col items-center gap-2 cursor-pointer group"
                >
                    <div
                        className={`w-32 h-32 rounded-full flex items-center justify-center bg-primary/10 text-primary transition-colors shadow-md transform group-hover:scale-105 duration-300 ${selectedCategoryId === 'All' ? 'ring-4 ring-primary' : ''}`}
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>
                    <h3 className="text-accent text-center font-semibold font-poppins">All Products</h3>
                </div>
                {categories.map(category => (
                    <div
                        key={category.id}
                        onClick={() => setSelectedCategoryId(category.id)}
                        className="flex flex-col items-center gap-2 cursor-pointer group"
                    >
                        <div
                            className={`relative w-32 h-32 rounded-full overflow-hidden transform group-hover:scale-105 transition-transform duration-300 shadow-md ${selectedCategoryId === category.id ? 'ring-4 ring-primary' : ''}`}
                        >
                            <img src={category.imageUrl} alt={category.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <h3 className="text-accent text-center font-semibold font-poppins">{category.name}</h3>
                    </div>
                ))}
            </div>


            {/* Search Bar */}
             <div className="max-w-md mx-auto mb-12">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-full focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredAndSortedProducts.length > 0 ? (
                    filteredAndSortedProducts.map((product: Product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-16">
                        <h3 className="text-2xl font-semibold text-text-dark">No Products Found</h3>
                        <p className="text-text-light mt-2">Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopPage;