

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { getAIProductRecommendation } from '../services/geminiService';
import { AIResponse } from '../types';
import { SparklesIcon, UserIcon, UploadCloudIcon, XIcon, AlertTriangleIcon } from '../components/icons';
import RecommendationCard from '../components/RecommendationCard';

const AIPage: React.FC = () => {
    const { products } = useAppContext();
    const [query, setQuery] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
    const [lastQuery, setLastQuery] = useState<{ query: string; imagePreview: string | null } | null>(null);
    
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (imagePreview) URL.revokeObjectURL(imagePreview);
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setImageFile(null);
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
            setImagePreview(null);
        }
        // Also clear the file input
        const fileInput = document.getElementById('image-upload') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    };


    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() && !imageFile) return;

        setIsLoading(true);
        setError(null);
        setAiResponse(null);
        setLastQuery({ query, imagePreview });

        try {
            const result: AIResponse | null = await getAIProductRecommendation(query, products, imageFile || undefined);
            if (result) {
                setAiResponse(result);
            } else {
                setError('Could not get a recommendation. The AI may be unavailable or could not find a suitable product. Please try a different query.');
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again later.');
        } finally {
            setIsLoading(false);
            setQuery('');
            removeImage();
        }
    };

    const renderResponse = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="mt-4 text-text-light">Our AI is analyzing your query...</p>
                    <p className="text-sm text-gray-400">This may take a moment.</p>
                </div>
            );
        }
        if (error) {
            return <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg">{error}</div>;
        }
        if (!aiResponse) return null;

        if (aiResponse.isEmergency) {
             return (
                 <div className="text-center text-red-800 bg-red-100 p-6 rounded-lg border border-red-300">
                    <AlertTriangleIcon className="w-12 h-12 mx-auto text-red-500" />
                    <h2 className="text-2xl font-bold mt-4">Emergency Detected</h2>
                    <p className="mt-2">{aiResponse.emergencySuggestion || "Please seek immediate medical attention."}</p>
                </div>
            )
        }

        return (
            <div className="animate-fadeIn space-y-6">
               {/* User's Query */}
               {lastQuery && (
                    <div className="flex gap-4">
                        <div className="bg-gray-200 rounded-full h-10 w-10 flex-shrink-0 flex items-center justify-center">
                            <UserIcon className="w-6 h-6 text-gray-600"/>
                        </div>
                        <div className="bg-white p-4 rounded-lg rounded-tl-none shadow-md w-full">
                            <p className="font-semibold text-text-dark">Your Query:</p>
                            {lastQuery.query && <p className="text-text-light italic">"{lastQuery.query}"</p>}
                            {lastQuery.imagePreview && <img src={lastQuery.imagePreview} alt="your upload" className="mt-2 max-h-32 rounded"/>}
                        </div>
                    </div>
               )}
                {/* AI's Response */}
                 <div className="flex gap-4">
                    <div className="bg-primary rounded-full h-10 w-10 flex-shrink-0 flex items-center justify-center">
                        <SparklesIcon className="w-6 h-6 text-white"/>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-lg rounded-tl-none w-full space-y-4 border border-primary/20">
                        {aiResponse.image_analysis && (
                             <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                <h3 className="font-bold text-blue-800">Image Analysis</h3>
                                <p className="text-blue-700">Detected: <span className="font-semibold">{aiResponse.image_analysis.label}</span> (Confidence: {aiResponse.image_analysis.confidence}%)</p>
                            </div>
                        )}
                        <div className="prose prose-sm max-w-none text-text-dark">
                            <p className="whitespace-pre-line">{aiResponse.advice}</p>
                        </div>
                        
                        <div>
                            <h3 className="font-bold text-accent mb-2">
                                {aiResponse.recommendations.length > 0 ? "Here are my recommendations:" : "No direct matches found."}
                            </h3>
                            <div className="space-y-4">
                                {aiResponse.recommendations.map((rec) => (
                                    <RecommendationCard key={rec.productId} recommendation={rec} />
                                ))}
                            </div>
                        </div>

                         <div className="p-3 mt-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 text-sm">
                            <p className="font-bold">Disclaimer</p>
                            <p>{aiResponse.disclaimer}</p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto">
                <div className="text-center">
                    <SparklesIcon className="mx-auto h-12 w-12 text-secondary" />
                    <h1 className="text-4xl font-extrabold text-accent mt-4 font-poppins">Ask AIMartify AI</h1>
                    <p className="mt-2 text-lg text-text-light">
                        Describe your symptoms or upload an image, and our AI will find the perfect product for you from our store.
                    </p>
                </div>

                <div className="mt-8 bg-white p-4 rounded-lg shadow-md">
                    <form onSubmit={handleSearch}>
                        <textarea
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g., 'I have dry skin on my face' or 'I need help focusing'"
                            className="w-full text-lg p-4 rounded-t-lg border-2 border-gray-200 focus:ring-2 focus:ring-primary focus:outline-none resize-none"
                            rows={3}
                            disabled={isLoading}
                        />

                        {imagePreview && (
                            <div className="relative p-2 border-x-2 border-gray-200">
                                <img src={imagePreview} alt="upload preview" className="max-h-40 rounded-lg" />
                                <button type="button" onClick={removeImage} className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-1">
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                        
                        <div className="flex items-center justify-between p-2 border-2 border-t-0 border-gray-200 rounded-b-lg">
                             <label htmlFor="image-upload" className="cursor-pointer text-gray-500 hover:text-primary">
                                <UploadCloudIcon className="w-8 h-8"/>
                                <input id="image-upload" type="file" accept="image/*" className="sr-only" onChange={handleImageChange} disabled={isLoading}/>
                             </label>
                            <button
                                type="submit"
                                disabled={isLoading || (!query.trim() && !imageFile)}
                                className="bg-primary text-white font-bold py-2 px-6 rounded-full text-lg transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Thinking...' : 'Ask AI'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-8 min-h-[300px]">
                    {renderResponse()}
                </div>
            </div>
        </div>
    );
};

export default AIPage;