

import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Order } from '../../types';
import { CheckCircleIcon, XCircleIcon, UploadCloudIcon, XIcon, UserIcon, PhoneIcon, TagIcon } from '../../components/icons';

const AdminPaymentSystemPage: React.FC = () => {
    const { 
        orders, 
        showToast, 
        qrCodeUrl, 
        updateQrCode, 
        upiName, 
        upiId, 
        updateUpiDetails,
        confirmUpiPayment,
        cancelUpiPayment,
    } = useAppContext();
    
    const [localUpiName, setLocalUpiName] = useState(upiName || '');
    const [localUpiId, setLocalUpiId] = useState(upiId || '');

    // Fix: Synchronize local state with context to ensure saved values are always displayed.
    useEffect(() => {
        setLocalUpiName(upiName || '');
        setLocalUpiId(upiId || '');
    }, [upiName, upiId]);

    const pendingUpiOrders = orders.filter(o => o.paymentMethod === 'UPI' && o.showInPendingUpi);

    const handleCancelOrder = (order: Order) => {
        if (window.confirm(`Are you sure you want to cancel the payment for order ${order.id}? This cannot be undone.`)) {
            cancelUpiPayment(order.id);
        }
    };

    const handleQrCodeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                showToast('File size should not exceed 2MB.', 'error');
                return;
            }
            try {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64String = reader.result as string;
                    updateQrCode(base64String);
                    showToast('QR Code updated successfully.', 'success');
                };
                reader.readAsDataURL(file);
            } catch (error) {
                showToast('Failed to upload QR code.', 'error');
            }
        }
    };
    
    const handleSaveUpiDetails = () => {
        updateUpiDetails(localUpiName, localUpiId);
        showToast('UPI details saved successfully.', 'success');
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div>
                <h1 className="text-3xl font-bold text-accent font-poppins">Payment System Management</h1>
                <p className="text-text-light mt-1">Manage your store's UPI QR code and verify pending payments.</p>
            </div>

            {/* UPI Configuration Display */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-accent mb-4">UPI Configuration</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Current QR Code</h3>
                        {qrCodeUrl ? (
                            <div className="relative group w-48">
                                <img src={qrCodeUrl} alt="Current UPI QR Code" className="w-48 h-48 object-contain border rounded-lg p-1 bg-white" />
                                <button
                                    onClick={() => updateQrCode(null)}
                                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    title="Remove QR Code"
                                >
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div className="w-48 h-48 flex items-center justify-center border rounded-lg bg-gray-100">
                                <p className="text-sm text-gray-500 p-4 text-center">No QR Code uploaded.</p>
                            </div>
                        )}
                    </div>
                    <div>
                        <label htmlFor="qr-upload" className="block text-sm font-medium text-gray-700 mb-2">Upload New QR Code</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <UploadCloudIcon className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="flex text-sm text-gray-600">
                                    <label htmlFor="qr-upload-input" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-teal-700">
                                        <span>Upload an image</span>
                                        <input id="qr-upload-input" name="qr-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleQrCodeUpload} />
                                    </label>
                                </div>
                                <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 2MB</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 border-t pt-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">UPI Account Details</h3>
                    <p className="text-sm text-gray-600 mb-4">Enter the name and UPI ID associated with your QR code. This will be shown to customers.</p>
                    <div className="space-y-4 max-w-md">
                        <div>
                            <label htmlFor="upiName" className="block text-sm font-medium text-gray-700">UPI Account Name</label>
                            <input type="text" id="upiName" value={localUpiName} onChange={(e) => setLocalUpiName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="e.g., John Doe" />
                        </div>
                        <div>
                            <label htmlFor="upiId" className="block text-sm font-medium text-gray-700">UPI ID</label>
                            <input type="text" id="upiId" value={localUpiId} onChange={(e) => setLocalUpiId(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="e.g., johndoe@okbank" />
                        </div>
                        <div className="flex justify-end">
                            <button onClick={handleSaveUpiDetails} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">
                                Save UPI Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Verification */}
            <div className="bg-white rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-accent p-6 border-b">Pending UPI Verifications ({pendingUpiOrders.length})</h2>
                {pendingUpiOrders.length > 0 ? (
                    <div className="p-4 space-y-4 bg-gray-50">
                        {pendingUpiOrders.map(order => (
                            <PendingUpiCard 
                                key={order.id}
                                order={order}
                                onConfirm={() => confirmUpiPayment(order.id)}
                                onCancel={() => handleCancelOrder(order)}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500 p-8">No pending UPI payments to verify.</p>
                )}
            </div>
        </div>
    );
};

interface PendingUpiCardProps {
    order: Order;
    onConfirm: () => void;
    onCancel: () => void;
}

const PendingUpiCard: React.FC<PendingUpiCardProps> = ({ order, onConfirm, onCancel }) => (
    <div className="bg-white rounded-lg shadow-lg border border-yellow-300 p-4 transition-shadow hover:shadow-xl">
        <div className="flex flex-col md:flex-row justify-between md:items-center border-b pb-3 mb-3">
            <div>
                <p className="font-bold text-lg text-accent">Order ID: {order.id}</p>
                <p className="text-xs text-gray-500">Date: {new Date(order.date).toLocaleString()}</p>
            </div>
            <div className="text-sm text-yellow-800 bg-yellow-100 font-semibold px-3 py-1 rounded-full mt-2 md:mt-0 self-start">
                Status: Pending Verification
            </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Customer Info */}
            <div className="space-y-2 text-sm lg:col-span-1">
                <h4 className="font-semibold text-gray-700 border-b pb-1 mb-2">Customer Details</h4>
                <p className="flex items-center gap-2"><UserIcon className="w-4 h-4 text-gray-500 flex-shrink-0" /> {order.customerName}</p>
                <p className="flex items-center gap-2"><PhoneIcon className="w-4 h-4 text-gray-500 flex-shrink-0" /> {order.customerPhone}</p>
                <div className="flex items-start gap-2">
                    <TagIcon className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
                    <span className="font-mono bg-gray-100 p-1 rounded text-xs break-all">{order.customerUpiId || 'Not provided'}</span>
                </div>
            </div>

            {/* Payment Details & Actions */}
            <div className="lg:col-span-2 flex flex-col sm:flex-row gap-6">
                <div className="flex-grow space-y-1 text-sm bg-blue-50/70 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-gray-800 text-base mb-2">Payment Breakdown</h4>
                    <div className="flex justify-between text-gray-600"><span>Subtotal:</span> <span>₹{order.subtotal.toLocaleString('en-IN')}</span></div>
                    <div className="flex justify-between text-gray-600"><span>Delivery:</span> <span>₹{order.deliveryCharge.toLocaleString('en-IN')}</span></div>
                    {order.bundleDiscount > 0 && <div className="flex justify-between text-green-600"><span>Discount:</span> <span>- ₹{order.bundleDiscount.toLocaleString('en-IN')}</span></div>}
                    <div className="flex justify-between font-bold text-gray-800 mt-2 pt-2 border-t"><span>Total Payable:</span> <span>₹{order.total.toLocaleString('en-IN')}</span></div>
                    <div className="flex justify-between font-bold text-blue-600 text-lg mt-1"><span>Amount Received:</span> <span>₹{(order.upiPaidAmount || 0).toLocaleString('en-IN')}</span></div>
                </div>

                <div className="flex flex-col justify-center items-center gap-3 flex-shrink-0 sm:w-48">
                    <button 
                        onClick={onConfirm} 
                        title="Confirm Payment" 
                        className="w-full flex justify-center items-center gap-2 bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors shadow-md hover:shadow-lg"
                    >
                        <CheckCircleIcon className="w-5 h-5"/>
                        <span>Verify Payment</span>
                    </button>
                    <button 
                        onClick={onCancel} 
                        title="Cancel Payment" 
                        className="w-full flex justify-center items-center gap-2 bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors shadow-md hover:shadow-lg"
                    >
                        <XCircleIcon className="w-5 h-5"/>
                        <span>Cancel Payment</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
);


export default AdminPaymentSystemPage;
