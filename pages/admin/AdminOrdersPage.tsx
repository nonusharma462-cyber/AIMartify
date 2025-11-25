


import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { getAIOrderInsights } from '../../services/geminiService';
import { Order } from '../../types';
import { SparklesIcon, XIcon, CheckIcon, TruckIcon, CreditCardIcon, CheckCircleIcon } from '../../components/icons';

const AdminOrdersPage: React.FC = () => {
    const { orders, updateOrderStatus, updateOrderPaymentStatus, cancelOrder, shipOrder } = useAppContext();
    const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
    const [shippingOrder, setShippingOrder] = useState<Order | null>(null);
    const [filter, setFilter] = useState('All');
    const [isAIOpen, setIsAIOpen] = useState(false);

    const filteredOrders = useMemo(() => {
        if (filter === 'All') return orders;
        return orders.filter(o => o.paymentMethod === filter);
    }, [orders, filter]);

    const handleConfirmOrder = (orderId: string) => {
        updateOrderStatus(orderId, 'Processing');
    };
    
    const handleOutOfDelivery = (orderId: string) => {
        updateOrderStatus(orderId, 'Out for Delivery');
    };

    const handleMarkAsDelivered = (orderId: string) => {
        updateOrderStatus(orderId, 'Delivered');
        if (orders.find(o => o.id === orderId)?.paymentMethod === 'COD') {
            updateOrderPaymentStatus(orderId, 'Paid');
        }
    };
    
    const handleCancelOrder = (orderId: string) => {
        if (window.confirm("Are you sure you want to cancel this order?")) {
            cancelOrder(orderId);
        }
    };

    const getStatusBadge = (status: Order['status']) => {
        const styles: { [key in Order['status']]: string } = {
            Placed: "bg-blue-100 text-blue-800",
            Processing: "bg-yellow-100 text-yellow-800",
            Shipped: "bg-indigo-100 text-indigo-800",
            'Out for Delivery': "bg-purple-100 text-purple-800",
            Delivered: "bg-green-100 text-green-800",
            Cancelled: "bg-red-100 text-red-800",
            'Payment Cancelled By Admin': "bg-red-100 text-red-800",
        };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>{status}</span>;
    };
    
    const getPaymentBadge = (method: Order['paymentMethod']) => {
        const styles = {
            COD: "bg-orange-100 text-orange-800",
            UPI: "bg-green-100 text-green-800"
        };
        return <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[method]}`}>{method}</span>
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h1 className="text-3xl font-bold font-poppins" style={{ color: '#007C91' }}>Manage Orders</h1>
                <div className="flex items-center gap-2">
                     <button onClick={() => setIsAIOpen(true)} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-80 flex items-center gap-2">
                        <SparklesIcon className="w-5 h-5" />
                        Ask AI Assistant
                    </button>
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="p-2 border rounded-lg bg-white">
                        <option value="All">All Payments</option>
                        <option value="UPI">UPI Orders</option>
                        <option value="COD">COD Orders</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Order ID</th>
                            <th scope="col" className="px-6 py-3">Customer</th>
                            <th scope="col" className="px-6 py-3">Total</th>
                            <th scope="col" className="px-6 py-3">Payment</th>
                            <th scope="col" className="px-6 py-3">Delivery Status</th>
                            <th scope="col" className="px-6 py-3">Order Date</th>
                            <th scope="col" className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => (
                            <tr key={order.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 cursor-pointer hover:underline" onClick={() => setViewingOrder(order)}>{order.id}</td>
                                <td className="px-6 py-4">{order.customerName}</td>
                                <td className="px-6 py-4 font-semibold">₹{order.total.toLocaleString('en-IN')}</td>
                                <td className="px-6 py-4 flex flex-col gap-1">
                                    {getPaymentBadge(order.paymentMethod)}
                                    <span className={`text-xs ${order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-600'}`}>{order.paymentStatus}</span>
                                </td>
                                <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                                <td className="px-6 py-4">{new Date(order.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 flex gap-2 justify-center">
                                     <button onClick={() => handleConfirmOrder(order.id)} title="Confirm Order" className="p-2 text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed" disabled={order.status !== 'Placed'}><CheckIcon className="w-4 h-4"/></button>
                                     <button onClick={() => setShippingOrder(order)} title="Ship Order" className="p-2 text-indigo-600 bg-indigo-100 rounded-full hover:bg-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed" disabled={order.status !== 'Processing'}><TruckIcon className="w-4 h-4"/></button>
                                     <button onClick={() => handleOutOfDelivery(order.id)} title="Mark as Out for Delivery" className="p-2 text-purple-600 bg-purple-100 rounded-full hover:bg-purple-200 disabled:opacity-50 disabled:cursor-not-allowed" disabled={order.status !== 'Shipped'}><TruckIcon className="w-4 h-4"/></button>
                                     <button onClick={() => handleMarkAsDelivered(order.id)} title="Mark as Delivered" className="p-2 text-green-600 bg-green-100 rounded-full hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed" disabled={order.status !== 'Shipped' && order.status !== 'Out for Delivery'}><CheckCircleIcon className="w-4 h-4"/></button>
                                     <button onClick={() => handleCancelOrder(order.id)} title="Cancel Order" className="p-2 text-red-600 bg-red-100 rounded-full hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed" disabled={order.status === 'Cancelled' || order.status === 'Delivered'}><XIcon className="w-4 h-4"/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            {viewingOrder && (
                <OrderDetailsModal order={viewingOrder} onClose={() => setViewingOrder(null)} onUpdatePayment={updateOrderPaymentStatus} />
            )}
            {shippingOrder && (
                <ShippingModal 
                    order={shippingOrder} 
                    onClose={() => setShippingOrder(null)} 
                    onShip={(id, courier, tracking) => {
                        shipOrder(id, courier, tracking);
                        setShippingOrder(null);
                    }}
                />
            )}
            {isAIOpen && (
                <AIAssistantModal orders={orders} onClose={() => setIsAIOpen(false)} />
            )}
        </div>
    );
};

const OrderDetailsModal: React.FC<{ order: Order; onClose: () => void; onUpdatePayment: (id: string, status: 'Paid' | 'Pending' | 'Cancelled') => void }> = ({ order, onClose, onUpdatePayment }) => {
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
                            <p><strong>Email:</strong> {order.customerEmail}</p>
                            <p><strong>Phone:</strong> {order.customerPhone}</p>
                            <p><strong>Address:</strong> {order.address}</p>
                        </div>
                        <div className="space-y-1 bg-gray-50 p-3 rounded-lg">
                             <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
                             <p><strong>Total:</strong> <span className="font-bold text-lg text-primary">₹{order.total.toLocaleString('en-IN')}</span></p>
                             <p><strong>Status:</strong> {order.status}</p>
                             <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
                             <div className="flex items-center gap-2">
                                <p><strong>Payment Status:</strong> {order.paymentStatus}</p>
                                {order.paymentMethod === 'COD' && order.paymentStatus === 'Pending' && (
                                    <button onClick={() => onUpdatePayment(order.id, 'Paid')} className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-md hover:bg-green-600">Mark as Paid</button>
                                )}
                             </div>
                             {order.paymentMethod === 'UPI' && order.paymentReferenceId && (
                                <p><strong>Ref ID:</strong> {order.paymentReferenceId}</p>
                             )}
                             {order.paymentMethod === 'UPI' && order.customerUpiId && (
                                <p><strong>Customer UPI:</strong> {order.customerUpiId}</p>
                             )}
                        </div>
                    </div>
                    {order.customerNotes && <p className="text-sm mt-2"><strong>Customer Note:</strong> <em>"{order.customerNotes}"</em></p>}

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

const ShippingModal: React.FC<{
    order: Order;
    onClose: () => void;
    onShip: (orderId: string, courierName: string, trackingNumber: string) => void;
}> = ({ order, onClose, onShip }) => {
    const [courierName, setCourierName] = useState('');
    const [trackingNumber, setTrackingNumber] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!courierName.trim() || !trackingNumber.trim()) {
            alert('Please provide both courier name and tracking number.');
            return;
        }
        onShip(order.id, courierName, trackingNumber);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fadeIn">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <div className="flex justify-between items-start">
                            <h2 className="text-2xl font-bold text-accent mb-4">Ship Order: {order.id}</h2>
                            <button type="button" onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full"><XIcon className="w-6 h-6" /></button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="courierName" className="block text-sm font-medium text-gray-700">Courier Name</label>
                                <input
                                    type="text"
                                    id="courierName"
                                    value={courierName}
                                    onChange={(e) => setCourierName(e.target.value)}
                                    required
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                    placeholder="e.g., Delhivery, Blue Dart"
                                />
                            </div>
                            <div>
                                <label htmlFor="trackingNumber" className="block text-sm font-medium text-gray-700">Tracking Number</label>
                                <input
                                    type="text"
                                    id="trackingNumber"
                                    value={trackingNumber}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                    required
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                    placeholder="e.g., DEL123456789"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-4 flex justify-end gap-4 rounded-b-lg">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">Confirm Shipment</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const AIAssistantModal: React.FC<{ orders: Order[], onClose: () => void }> = ({ orders, onClose }) => {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleQuery = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        setIsLoading(true);
        setResponse('');
        const result = await getAIOrderInsights(query, orders);
        setResponse(result || 'Sorry, an error occurred.');
        setIsLoading(false);
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fadeIn">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
                 <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold text-accent flex items-center gap-2"><SparklesIcon className="w-6 h-6 text-secondary"/> AI Order Assistant</h2>
                    <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full"><XIcon className="w-6 h-6"/></button>
                </div>
                <div className="p-4 h-[50vh] overflow-y-auto bg-gray-50">
                    {isLoading && <div className="text-center p-8">Thinking...</div>}
                    {response && <pre className="whitespace-pre-wrap font-sans text-sm text-text-dark">{response}</pre>}
                    {!response && !isLoading && <p className="text-center text-gray-500 p-8">Ask me anything about your orders! e.g., "How many UPI orders were completed?" or "Which customer ordered product ID 3?"</p>}
                </div>
                <form onSubmit={handleQuery} className="p-4 border-t flex gap-2">
                    <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ask a question..." className="flex-grow p-2 border rounded-lg focus:ring-primary focus:outline-none"/>
                    <button type="submit" disabled={isLoading} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 disabled:bg-gray-400">Send</button>
                </form>
            </div>
        </div>
    )
}

export default AdminOrdersPage;