import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CheckCircleIcon, XCircleIcon } from './icons';

const Toast: React.FC = () => {
    const { toast } = useAppContext();

    if (!toast) {
        return null;
    }

    const isSuccess = toast.type === 'success';

    return (
        <div
            key={toast.id}
            className={`fixed top-5 right-5 z-[100] flex items-center p-4 rounded-lg shadow-lg text-white animate-fadeIn ${
                isSuccess ? 'bg-green-500' : 'bg-red-500'
            }`}
        >
            {isSuccess ? <CheckCircleIcon className="w-6 h-6 mr-3" /> : <XCircleIcon className="w-6 h-6 mr-3" />}
            <span>{toast.message}</span>
        </div>
    );
};

export default Toast;
