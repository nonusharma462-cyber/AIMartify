

import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Trash2Icon, XIcon, AlertTriangleIcon, PackageIcon, TagIcon, ClipboardListIcon, CreditCardIcon, SparklesIcon } from '../../components/icons';

type ActionType = 'products' | 'categories' | 'orders' | 'payment' | 'ai';

const ACTION_DETAILS: { [key in ActionType]: { title: string, description: string, icon: React.FC<{className?: string}> } } = {
    products: {
        title: 'Delete All Products',
        description: 'Permanently deletes all product data from the store. This action is irreversible and will empty your product catalog.',
        icon: PackageIcon,
    },
    categories: {
        title: 'Delete All Categories',
        description: 'Permanently deletes all category data. This will leave all products uncategorized until new categories are created.',
        icon: TagIcon,
    },
    orders: {
        title: 'Delete All Orders',
        description: 'Deletes all order, customer, and delivery history. This clears all sales records and associated user information.',
        icon: ClipboardListIcon,
    },
    payment: {
        title: 'Reset Payment Data',
        description: 'Resets the configured UPI details and removes the uploaded QR code, clearing all payment gateway settings.',
        icon: CreditCardIcon,
    },
    ai: {
        title: 'Reset AI Data Index',
        description: 'The AI knowledge base is built from your products. Deleting all products will automatically reset the AI data.',
        icon: SparklesIcon,
    }
};

const AdminDatabaseResetPage: React.FC = () => {
    const { verifyPassword, showToast, clearProducts, clearCategories, clearOrders, resetPaymentConfig } = useAppContext();
    const [modalState, setModalState] = useState<{ isOpen: boolean, action: ActionType | null }>({ isOpen: false, action: null });

    const handleActionClick = (action: ActionType) => {
        setModalState({ isOpen: true, action });
    };

    const handleConfirmDelete = (password: string) => {
        if (!verifyPassword(password)) {
            showToast('Incorrect admin password. Action cancelled.', 'error');
            setModalState({ isOpen: false, action: null });
            return;
        }

        switch (modalState.action) {
            case 'products':
                clearProducts();
                break;
            case 'categories':
                clearCategories();
                break;
            case 'orders':
                clearOrders();
                break;
            case 'payment':
                resetPaymentConfig();
                break;
            case 'ai':
                clearProducts(); // AI data is tied to products
                break;
        }

        showToast('Data deleted successfully.', 'success');
        setModalState({ isOpen: false, action: null });
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div>
                <h1 className="text-3xl font-bold text-accent font-poppins">Database Reset & Clean-Up</h1>
                <p className="text-text-light mt-1">
                    Use these tools to permanently delete all data before your official website launch. This ensures a clean start.
                </p>
            </div>

            <div className="bg-red-100 border-l-4 border-red-500 text-red-800 p-4 rounded-md shadow-md" role="alert">
                <div className="flex">
                    <div className="py-1"><AlertTriangleIcon className="h-6 w-6 text-red-500 mr-4"/></div>
                    <div>
                        <p className="font-bold">Extreme Danger Zone!</p>
                        <p>These actions are irreversible and will permanently delete all selected data. They cannot be undone. Proceed only if you are absolutely sure.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.keys(ACTION_DETAILS).map(key => (
                    <ActionCard key={key} actionType={key as ActionType} onAction={handleActionClick} />
                ))}
            </div>
             <p className="text-center text-sm text-gray-500 mt-4">
                After launch, all new products, users, and orders will be saved here. This system keeps your database structure intact.
            </p>

            {modalState.isOpen && modalState.action && (
                <ConfirmationModal
                    actionDetails={ACTION_DETAILS[modalState.action]}
                    onClose={() => setModalState({ isOpen: false, action: null })}
                    onConfirm={handleConfirmDelete}
                />
            )}
        </div>
    );
};

const ActionCard: React.FC<{ actionType: ActionType; onAction: (action: ActionType) => void; }> = ({ actionType, onAction }) => {
    const { title, description, icon: Icon } = ACTION_DETAILS[actionType];
    const isLinked = actionType === 'ai';

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border flex flex-col transform hover:-translate-y-1 transition-transform duration-300">
            <div className="flex-grow">
                <Icon className="w-8 h-8 text-red-500 mb-3" />
                <h2 className="text-xl font-bold text-accent mb-2">{title}</h2>
                <p className="text-sm text-text-light">{description}</p>
            </div>
            <div className="mt-6">
                <button
                    onClick={() => onAction(actionType)}
                    className={`w-full flex items-center justify-center gap-2 font-bold py-3 px-4 rounded-xl transition-colors shadow-md hover:shadow-lg ${
                        isLinked
                            ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
                            : 'bg-red-600 text-white hover:bg-red-700'
                    }`}
                >
                    <Trash2Icon className="w-5 h-5" />
                    <span>{isLinked ? 'Run Linked Action' : 'Delete All Data'}</span>
                </button>
            </div>
        </div>
    );
}

const ConfirmationModal: React.FC<{
    actionDetails: { title: string, description: string };
    onClose: () => void;
    onConfirm: (password: string) => void;
}> = ({ actionDetails, onClose, onConfirm }) => {
    const [password, setPassword] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onConfirm(password);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 animate-fadeIn">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <div className="flex justify-between items-start">
                             <h2 className="text-2xl font-bold text-red-600 mb-4 flex items-center gap-3"><AlertTriangleIcon/> {actionDetails.title}</h2>
                             <button type="button" onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full"><XIcon className="w-6 h-6"/></button>
                        </div>
                        <p className="text-text-light mb-4">
                            This is your final confirmation. This action is permanent and cannot be undone. To proceed, please enter your admin password and hold the delete button.
                        </p>
                        <div>
                            <label htmlFor="password-confirm" className="block text-sm font-medium text-gray-700">Admin Password</label>
                            <input
                                type="password"
                                id="password-confirm"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoFocus
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 flex justify-end gap-4 rounded-b-lg">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">
                            Cancel
                        </button>
                        <HoldToDeleteButton onConfirm={() => onConfirm(password)} isDisabled={!password}/>
                    </div>
                </form>
            </div>
        </div>
    );
};

const HoldToDeleteButton: React.FC<{ onConfirm: () => void; isDisabled: boolean }> = ({ onConfirm, isDisabled }) => {
    // Fix: Replaced NodeJS.Timeout with number for browser compatibility in useRef type, resolving a TypeScript error.
    const holdTimeout = useRef<number | null>(null);
    const [progress, setProgress] = useState(0);
    const HOLD_DURATION = 3000; // 3 seconds

    const handleMouseDown = () => {
        if (isDisabled) return;
        setProgress(1); // Start animation
        holdTimeout.current = window.setTimeout(() => {
            onConfirm();
        }, HOLD_DURATION);
    };

    const handleMouseUpOrLeave = () => {
        if (holdTimeout.current) {
            clearTimeout(holdTimeout.current);
            holdTimeout.current = null;
        }
        setProgress(0); // Reset animation
    };
    
    useEffect(() => {
        return () => {
            if (holdTimeout.current) clearTimeout(holdTimeout.current);
        }
    }, []);

    const progressStyle = {
        transition: `width ${progress > 0 ? HOLD_DURATION : 0}ms linear`,
        width: `${progress * 100}%`
    };

    return (
        <button
            type="button"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            disabled={isDisabled}
            className="relative bg-red-600 text-white font-bold py-2 px-4 rounded-lg overflow-hidden disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
            <div className="absolute top-0 left-0 h-full bg-red-800/70" style={progressStyle}></div>
            <span className="relative z-10">Hold to Delete</span>
        </button>
    );
};


export default AdminDatabaseResetPage;
