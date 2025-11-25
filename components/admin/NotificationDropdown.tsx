
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { BellIcon, CheckIcon } from '../icons';

const NotificationDropdown: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useAppContext();
    const navigate = useNavigate();

    const handleNotificationClick = (notificationId: number, orderId: string) => {
        markNotificationAsRead(notificationId);
        navigate('/admin/orders');
        onClose();
    };
    
    const handleMarkAllRead = () => {
        markAllNotificationsAsRead();
    };
    
    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="absolute top-14 right-0 w-80 bg-white rounded-lg shadow-2xl border border-gray-200/80 z-50 animate-fadeIn">
            <div className="flex justify-between items-center p-3 border-b">
                <h3 className="font-bold text-gray-800">Notifications</h3>
                {unreadCount > 0 && (
                    <button onClick={handleMarkAllRead} className="text-xs font-semibold text-blue-600 hover:underline">
                        Mark all as read
                    </button>
                )}
            </div>
            
            <div className="max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                    notifications.map(notification => (
                        <div
                            key={notification.id}
                            onClick={() => handleNotificationClick(notification.id, notification.orderId)}
                            className={`flex items-start gap-3 p-3 cursor-pointer hover:bg-gray-100 transition-colors ${!notification.isRead ? 'bg-blue-50/50' : ''}`}
                        >
                            <div className="flex-shrink-0 mt-1">
                                {!notification.isRead ? (
                                    <span className="w-2.5 h-2.5 bg-blue-500 rounded-full block"></span>
                                ) : (
                                     <CheckIcon className="w-4 h-4 text-gray-400" />
                                )}
                            </div>
                            <div className="flex-grow">
                                <p className="text-sm text-gray-700">{notification.message}</p>
                                <p className="text-xs text-gray-400 mt-1">
                                    {new Date(notification.timestamp).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center p-8 text-sm text-gray-500">
                        <BellIcon className="w-10 h-10 mx-auto text-gray-300 mb-2"/>
                        You have no notifications.
                    </div>
                )}
            </div>

            <div className="p-2 bg-gray-50 text-center border-t">
                <button onClick={() => { navigate('/admin/orders'); onClose(); }} className="text-sm font-bold text-primary hover:underline">
                    View All Orders
                </button>
            </div>
        </div>
    );
};

export default NotificationDropdown;
