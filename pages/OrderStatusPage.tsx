import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { CheckIcon } from '../components/icons';

const STATUSES = ['Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Arriving', 'Delivered'];
const STATUS_DURATION = 2500; // 2.5 seconds per status

// --- Reusable Components for the Page ---

const Timeline = ({ currentStatusIndex }: { currentStatusIndex: number }) => {
    const progressPercentage = (currentStatusIndex / (STATUSES.length - 1)) * 100;
    
    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <div className="relative h-2 bg-gray-200 rounded-full">
                <div 
                    className="absolute top-0 left-0 h-2 bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                ></div>
                <div className="absolute w-full -top-1/2 -translate-y-1/2 flex justify-between">
                    {STATUSES.map((status, index) => {
                        const isActive = index === currentStatusIndex;
                        const isCompleted = index < currentStatusIndex;
                        
                        return (
                            <div key={status} className="relative flex flex-col items-center">
                                <div 
                                    className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                                        isActive ? 'bg-yellow-400 border-yellow-500 scale-125 shadow-lg' : 
                                        isCompleted ? 'bg-blue-500 border-blue-600' : 'bg-white border-gray-300'
                                    }`}
                                >
                                    {isCompleted && <CheckIcon className="w-full h-full p-0.5 text-white" />}
                                </div>
                                <span 
                                    className={`absolute top-8 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                                        isActive ? 'text-yellow-600 scale-110 -translate-y-1' :
                                        isCompleted ? 'text-blue-600' : 'text-gray-500'
                                    }`}
                                >
                                    {status}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const AnimationScene = ({ currentStatusIndex }: { currentStatusIndex: number }) => {
    // We move the scene from 5% to 85% to leave space at the start and end
    const progressPercentage = 5 + (currentStatusIndex / (STATUSES.length - 1)) * 80;
    
    return (
        <div className="relative w-full h-64 bg-gradient-to-t from-green-50 to-blue-50 overflow-hidden">
            {/* Background Elements */}
            <svg viewBox="0 0 400 100" className="absolute bottom-0 left-0 w-full h-full" preserveAspectRatio="none">
                <path d="M0,100 C150,100 200,80 400,100 L400,100 L0,100 Z" fill="#D1FAE5"></path>
                <path d="M0,100 C50,95 150,90 400,95 L400,100 L0,100 Z" fill="#E0F2FE"></path>
            </svg>
            
            {/* House (Destination) */}
            <div className="absolute bottom-1 right-[5%] w-24 h-32">
                 <div className="w-full h-full bg-white rounded-t-lg shadow-lg border-2 border-gray-200">
                    <div className="absolute top-8 left-4 w-6 h-8 bg-blue-200 rounded-sm border border-gray-300"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-8 h-12 bg-gray-700 rounded-sm border-2 border-gray-800">
                        <div className="absolute top-1/2 left-1.5 w-1 h-1 bg-yellow-400 rounded-full"></div>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-6 bg-gray-600 rounded-t-md"></div>
                 </div>
            </div>
            
            {/* Delivery Person and Pallet */}
            <div 
                className="absolute bottom-0 h-24 transition-all duration-1000 ease-out"
                style={{ left: `calc(${progressPercentage}% - 3rem)` }}
            >
                <div className="flex items-end">
                    {/* Person */}
                    <div className="w-8 h-20 bg-blue-500 rounded-t-full relative shadow-md">
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-blue-300 rounded-full"></div>
                    </div>
                     {/* Pallet with Boxes */}
                    <div className="relative -ml-2 animate-wiggle" style={{ animationDuration: '2.5s' }}>
                        <div className="w-16 h-12 bg-yellow-200 rounded-md shadow-lg flex flex-col justify-end p-1 gap-1 border border-yellow-300">
                            <div className="w-full h-1/2 bg-yellow-500/50 rounded-sm"></div>
                            <div className="w-3/4 h-1/3 bg-yellow-500/50 rounded-sm self-end"></div>
                        </div>
                        <div className="absolute -bottom-1 left-0 w-16 h-2 bg-orange-300 rounded-sm"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DeliveredOverlay = ({ orderId, isVisible }: { orderId: string, isVisible: boolean }) => {
    if (!isVisible) return null;
    
    return (
        <div className="absolute inset-0 bg-black/30 flex justify-center items-center z-20 animate-fadeIn">
            <div className="text-center bg-white p-10 rounded-xl shadow-2xl transform scale-100">
                <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path className="checkmark__circle" strokeWidth="2" d="M12,2 C17.5228475,2 22,6.4771525 22,12 C22,17.5228475 17.5228475,22 12,22 C6.4771525,22 2,17.5228475 2,12 C2,6.4771525 6.4771525,2 12,2 Z" style={{ strokeDasharray: '166', strokeDashoffset: 166, animation: 'stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards' }} />
                    <path className="checkmark__check" fill="none" strokeWidth="2" d="M9 12l2 2 4-4" style={{ strokeDasharray: '48', strokeDashoffset: 48, animation: 'stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards' }} />
                </svg>
                <style>{`
                    @keyframes stroke { 100% { stroke-dashoffset: 0; } }
                `}</style>
                <h2 className="text-3xl font-bold text-accent mt-4">Order Delivered!</h2>
                <p className="text-text-light mt-2">Your order #{orderId} has arrived.</p>
            </div>
        </div>
    );
};


const OrderStatusPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { orders } = useAppContext();
    const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

    const order = orders.find(o => o.id === id);

    useEffect(() => {
        // This simulates the order status updates
        if (currentStatusIndex < STATUSES.length - 1) {
            const timer = setTimeout(() => {
                setCurrentStatusIndex(prevIndex => prevIndex + 1);
            }, STATUS_DURATION);
            
            return () => clearTimeout(timer);
        }
    }, [currentStatusIndex]);
    
    if (!order) {
        return <div className="p-8 text-center">Order not found.</div>;
    }

    return (
        <div className="flex flex-col items-center justify-center p-4 sm:p-8 min-h-[70vh] animate-fadeIn">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden relative">
                <div className="p-6 text-center border-b">
                    <h1 className="text-2xl sm:text-3xl font-bold text-accent font-poppins">Tracking Order: #{order.id}</h1>
                    <p className="text-text-light mt-1">Estimated Delivery: {new Date(order.expectedDeliveryDate || Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                </div>
                
                <div className="py-12 px-4">
                    <Timeline currentStatusIndex={currentStatusIndex} />
                </div>
                
                <AnimationScene currentStatusIndex={currentStatusIndex} />

                <DeliveredOverlay orderId={order.id} isVisible={currentStatusIndex === STATUSES.length - 1} />
            </div>
        </div>
    );
};

export default OrderStatusPage;