

import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { DatabaseIcon, Trash2Icon, XIcon } from '../../components/icons';

type ActionType = 'orders' | 'reviews' | 'deliveryAddress' | 'customers' | 'sessions' | 'carts' | 'aiLogs';

const ACTION_DETAILS: { [key in ActionType]: { title: string, description: string } } = {
    orders: {
        title: 'Delete All Orders',
        description: 'Permanently deletes all order records, including customer and delivery information associated with them. This is irreversible.'
    },
    reviews: {
        title: 'Delete All Reviews',
        description: 'Permanently deletes all customer feedback and review data from the system.'
    },
    deliveryAddress: {
        title: 'Reset Saved Address',
        description: 'Resets the locally stored delivery address to its default value. This primarily affects the checkout form.'
    },
    customers: {
        title: 'Delete Customer Data',
        description: 'Customer data is stored within order records. Deleting all orders will also remove all customer information.'
    },
    sessions: {
        title: 'Clear Session Data',
        description: 'User login sessions are temporary. This action clears any persisted data like the saved delivery address.'
    },
    carts: {
        title: 'Clear Cart/Wishlist Data',
        description: 'Carts are stored per user. Clearing all orders effectively clears the history of items that were in carts at checkout.'
    },
    aiLogs: {
        title: 'Clear AI Logs',
        description: 'This system does not store temporary AI logs. Your main AI knowledge base is preserved and unaffected.'
    }
}


const AdminDatabaseMaintenancePage: React.FC = () => {
    const {
        clearOrders,
        clearReviews,
        resetDeliveryAddress,
        verifyPassword,
        showToast,
        lastCleaned,
        setLastCleaned,
    } = useAppContext();
    
    const [modalState, setModalState] = useState<{ isOpen: boolean, action: ActionType | null }>({ isOpen: false, action: null });
    
    const handleActionClick = (action: ActionType) => {
        setModalState({ isOpen: true, action });
    };

    const handleConfirmDelete = (password: string) => {
        if (!verifyPassword(password)) {
            showToast('Incorrect password. Action cancelled.', 'error');
            setModalState({ isOpen: false, action: null });
            return;
        }

        switch (modalState.action) {
            case 'orders':
                clearOrders();
                break;
            case 'reviews':
                clearReviews();
                break;
            case 'deliveryAddress':
                resetDeliveryAddress();
                break;
            default:
                // For descriptive actions that piggyback on others
                if (modalState.action === 'customers') clearOrders();
                if (modalState.action === 'sessions') resetDeliveryAddress();
                if (modalState.action === 'carts') clearOrders();
                break;
        }

        setLastCleaned();
        showToast('Selected data deleted successfully. Main system data is safe.', 'success');
        setModalState({ isOpen: false, action: null });
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div>
                <h1 className="text-3xl font-bold text-accent font-poppins">Database Maintenance</h1>
                <p className="text-text-light mt-1">
                    Safely clear temporary data before launch. Core data like products and categories will not be affected.
                </p>
                {lastCleaned && (
                    <p className="text-sm text-gray-500 mt-2">
                        Last Cleaned On: {new Date(lastCleaned).toLocaleString()}
                    </p>
                )}
            </div>
            
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                <p className="font-bold">Warning!</p>
                <p>These actions are irreversible and will permanently delete data. Proceed with caution.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ActionCard actionType="orders" onAction={handleActionClick} />
                <ActionCard actionType="reviews" onAction={handleActionClick} />
                <ActionCard actionType="deliveryAddress" onAction={handleActionClick} />
                <ActionCard actionType="customers" onAction={handleActionClick} isLinked />
                <ActionCard actionType="sessions" onAction={handleActionClick} isLinked />
                <ActionCard actionType="carts" onAction={handleActionClick} isLinked />
                <ActionCard actionType="aiLogs" onAction={handleActionClick} isPlaceholder />
            </div>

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


interface ActionCardProps {
    actionType: ActionType;
    onAction: (action: ActionType) => void;
    isLinked?: boolean;
    isPlaceholder?: boolean;
}

const ActionCard: React.FC<ActionCardProps> = ({ actionType, onAction, isLinked, isPlaceholder }) => {
    const { title, description } = ACTION_DETAILS[actionType];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border flex flex-col">
            <div className="flex-grow">
                <h2 className="text-xl font-bold text-accent mb-2">{title}</h2>
                <p className="text-sm text-text-light">{description}</p>
            </div>
            <div className="mt-4">
                <button
                    onClick={() => onAction(actionType)}
                    disabled={isPlaceholder}
                    className={`w-full flex items-center justify-center gap-2 font-bold py-2 px-4 rounded-lg transition-colors ${
                        isPlaceholder
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : isLinked
                            ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500'
                            : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                >
                    <Trash2Icon className="w-5 h-5" />
                    <span>{isPlaceholder ? 'Not Applicable' : isLinked ? 'Run Linked Action' : 'Execute Deletion'}</span>
                </button>
            </div>
        </div>
    );
}

interface ConfirmationModalProps {
    actionDetails: { title: string, description: string };
    onClose: () => void;
    onConfirm: (password: string) => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ actionDetails, onClose, onConfirm }) => {
    const [password, setPassword] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onConfirm(password);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fadeIn">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <div className="flex justify-between items-start">
                             <h2 className="text-2xl font-bold text-red-600 mb-4">{actionDetails.title}</h2>
                             <button type="button" onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full"><XIcon className="w-6 h-6"/></button>
                        </div>
                        <p className="text-text-light mb-4">
                            You are about to perform an irreversible action. To proceed, please enter your admin password.
                        </p>
                        <div>
                            <label htmlFor="password-confirm" className="block text-sm font-medium text-gray-700">Admin Password</label>
                            <input
                                type="password"
                                id="password-confirm"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                            />
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 flex justify-end gap-4 rounded-b-lg">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">
                            Cancel
                        </button>
                        <button type="submit" className="bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700">
                            Yes, Delete
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminDatabaseMaintenancePage;