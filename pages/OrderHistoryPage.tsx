import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Order } from '../types';
import { XIcon } from '../components/icons';
import { Link } from 'react-router-dom';

const OrderDetailsModal: React.FC<{ order: Order; onClose: () => void; }> = ({ order, onClose }) => {
    return (
         <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fadeIn">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                    <div className="flex justify-between items-start">
                        <h2 className="text-2xl font-bold text-accent mb-4">Order Details: {order.id}</h2>
                        <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full"><XIcon className="w-6 h-6"/></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                        <div className="space-y-1">
                            <p><strong>Customer:</strong> {order.customerName}</p>
                            <p><strong>Address:</strong> {order.address}</p>
                        </div>
                        <div className="space-y-1 bg-gray-50 p-3 rounded-lg">
                             <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
                             <p><strong>Total:</strong> <span className="font-bold text-lg text-primary">₹{order.total.toLocaleString('en-IN')}</span></p>
                             <p><strong>Status:</strong> {order.status}</p>
                             <p><strong>Payment Method:</strong> {order.paymentMethod} ({order.paymentStatus})</p>
                        </div>
                    </div>

                    <h3 className="text-lg font-bold text-accent mt-6 mb-2 border-t pt-4">Items Ordered</h3>
                    <div className="space-y-2">
                        {order.items.map(item => (
                            <div key={item.id} className="flex items-center gap-4 bg-gray-50 p-2 rounded-md">
                                <img src={item.imageUrls[0]} alt={item.name} className="w-12 h-12 rounded-md object-cover"/>
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                </div>
                                {/* Fix: Corrected property access from `item.price` to `item.sellingPrice` to display the correct price for each item in the order. */}
                                <p>₹{(item.sellingPrice * item.quantity).toLocaleString('en-IN')}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}


const OrderHistoryPage: React.FC = () => {
    const { orders } = useAppContext();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    // In a real app, you'd filter orders for the logged-in user.
    // For this demo, we'll show all orders and sort by most recent.
    const userOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const getStatusBadge = (status: Order['status']) => {
        const styles = {
            Placed: "bg-blue-100 text-blue-800",
            Processing: "bg-yellow-100 text-yellow-800",
            Shipped: "bg-indigo-100 text-indigo-800",
            Delivered: "bg-green-100 text-green-800",
            Cancelled: "bg-red-100 text-red-800",
        };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{status}</span>;
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <h1 className="text-4xl font-extrabold text-center text-accent mb-2 font-poppins">My Orders</h1>
            <p className="text-center text-text-light mb-8">
                View the history of your past purchases.
            </p>

            {userOrders.length === 0 ? (
                <div className="text-center bg-white p-12 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-text-dark">You have no orders yet.</h2>
                    <p className="text-text-light mt-2 mb-6">All your future orders will appear here.</p>
                    <Link to="/shop" className="bg-primary text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3">Order ID</th>
                                    <th scope="col" className="px-6 py-3">Date</th>
                                    <th scope="col" className="px-6 py-3">Total</th>
                                    <th scope="col" className="px-6 py-3">Status</th>
                                    <th scope="col" className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userOrders.map(order => (
                                    <tr key={order.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                        <td className="px-6 py-4">{new Date(order.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 font-semibold">₹{order.total.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                                        <td className="px-6 py-4 flex items-center gap-4">
                                            <button onClick={() => setSelectedOrder(order)} className="font-medium text-primary hover:underline">
                                                View Details
                                            </button>
                                            <Link to={`/order-status/${order.id}`} className="font-medium text-secondary hover:underline">
                                                Track Order
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            {selectedOrder && (
                <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
            )}
        </div>
    );
};

export default OrderHistoryPage;