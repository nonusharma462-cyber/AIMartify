

import React, { useState } from 'react';
import { SearchIcon, BellIcon, UserIcon, MenuIcon, ChevronLeftIcon } from '../icons';
import { useAppContext } from '../../context/AppContext';
import NotificationDropdown from './NotificationDropdown';

interface AdminHeaderProps {
    isSidebarCollapsed: boolean;
    setIsSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ isSidebarCollapsed, setIsSidebarCollapsed }) => {
    const { notifications } = useAppContext();
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm p-4 border-b border-gray-200/80 sticky top-0 z-20">
            <div className="flex items-center justify-between">
                {/* Left side: Toggle and Search */}
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
                        className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                    >
                        {isSidebarCollapsed ? <MenuIcon className="w-6 h-6 text-gray-600" /> : <ChevronLeftIcon className="w-6 h-6 text-gray-600" />}
                    </button>
                    <div className="relative hidden md:block">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search orders, products..."
                            className="w-full pl-10 pr-4 py-2 border rounded-full bg-gray-100 focus:ring-2 focus:ring-primary focus:outline-none"
                        />
                    </div>
                </div>

                {/* Right side: Welcome, Notifications, Profile */}
                <div className="flex items-center gap-6">
                    <span className="text-sm text-gray-600 hidden lg:block">
                        Welcome, <span className="font-semibold text-accent" style={{ textShadow: '0 0 5px rgba(38, 70, 83, 0.2)' }}>Admin</span>
                    </span>
                    <div className="relative">
                        <button 
                            onClick={() => setIsNotificationsOpen(prev => !prev)} 
                            className="relative text-gray-500 hover:text-primary transition-colors"
                        >
                            <BellIcon className="w-6 h-6" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                                    {unreadCount}
                                </span>
                            )}
                        </button>
                        {isNotificationsOpen && <NotificationDropdown onClose={() => setIsNotificationsOpen(false)} />}
                    </div>
                    <div className="flex items-center gap-2">
                        <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-9 h-9 rounded-full" />
                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold text-accent">Admin User</p>
                            <p className="text-xs text-gray-500">Super Admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;