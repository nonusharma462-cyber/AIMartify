import React from 'react';
import { XIcon, TruckIcon, SparklesIcon } from './icons';
import { useAppContext } from '../context/AppContext';

interface FreeDeliveryModalProps {
    isOpen: boolean;
    onClose: () => void;
    reason: 'MIN_SPEND' | 'MIN_QUANTITY' | null;
}

const FreeDeliveryModal: React.FC<FreeDeliveryModalProps> = ({ isOpen, onClose, reason }) => {
    const { minQuantityForFreeDelivery } = useAppContext();

    if (!isOpen) return null;
    
    const messages = {
        'MIN_QUANTITY': `You've unlocked FREE DELIVERY by buying ${minQuantityForFreeDelivery} of a special item!`,
        'MIN_SPEND': 'You get free delivery for spending over ₹5,000!',
    }

    const message = reason ? messages[reason] : 'You unlocked FREE DELIVERY!';

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex justify-center items-end sm:items-center p-4"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-sm relative text-center p-8 transform transition-all animate-slideUpFadeIn animate-glow"
                onClick={(e) => e.stopPropagation()}
                role="document"
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 z-20" aria-label="Close dialog">
                    <XIcon className="w-6 h-6" />
                </button>
                
                <div className="relative mx-auto flex items-center justify-center h-28 w-28 rounded-full bg-primary/10 mb-4">
                   <TruckIcon className="h-16 w-16 text-primary" />
                   <div className="absolute inset-0 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 w-1/2 h-full bg-white/30 animate-shine"></div>
                   </div>
                   <SparklesIcon className="absolute -top-1 -right-1 h-10 w-10 text-yellow-400" />
                   <SparklesIcon className="absolute bottom-0 -left-1 h-6 w-6 text-yellow-400 opacity-70" />
                </div>

                <h2 className="text-3xl font-extrabold text-accent font-poppins mb-2">Congratulations!</h2>
                <p className="text-lg text-text-light mb-6">
                    {message}
                </p>
                
                <button 
                    onClick={onClose} 
                    className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg text-lg transition-transform transform hover:scale-105"
                >
                    Awesome!
                </button>
            </div>
        </div>
    );
};

export default FreeDeliveryModal;