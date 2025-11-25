

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Order } from '../types';
import { AlertTriangleIcon } from '../components/icons';

const CheckoutPage: React.FC = () => {
    const { 
        cart, 
        clearCart, 
        addOrder, 
        deliveryAddress, 
        qrCodeUrl, 
        upiName, 
        upiId,
        cartSubtotal,
        cartBundleDiscount,
        cartDeliveryCost,
        cartFinalTotal,
        freeDeliveryReason,
        minQuantityForFreeDelivery
    } = useAppContext();
    const navigate = useNavigate();
    
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [finalOrder, setFinalOrder] = useState<Order | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi'>('cod');
    const [upiTransactionId, setUpiTransactionId] = useState('');
    const [customerUpiId, setCustomerUpiId] = useState('');

    // New state for payment restrictions
    const [isCodDisabled, setIsCodDisabled] = useState(false);
    const [paymentMessage, setPaymentMessage] = useState<string | null>(null);

    // Effect to handle payment logic based on cart total
    useEffect(() => {
        if (cartFinalTotal > 4000) {
            // Rule: Over ₹4,000 -> COD is disabled, only UPI is available
            setIsCodDisabled(true);
            setPaymentMessage("You have added products worth more than ₹4000. Cash on Delivery is not available for high-value orders. Please pay using UPI to continue.");
            // If COD was selected, automatically switch to UPI
            if (paymentMethod === 'cod') {
                setPaymentMethod('upi');
            }
        } else {
            // Rule: Up to ₹4,000 -> Both are available
            setIsCodDisabled(false);
            setPaymentMessage(null);
        }
    }, [cartFinalTotal, paymentMethod]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const selectedPaymentMethod = paymentMethod;

        if (!selectedPaymentMethod) {
            alert('Please select a valid payment method.');
            return;
        }

        if (selectedPaymentMethod === 'upi') {
            if (!upiTransactionId.trim()) {
                alert('Please enter your UPI Transaction ID to confirm the payment.');
                return;
            }
            if (!customerUpiId.trim()) {
                alert('Please enter your UPI ID to help us verify the payment.');
                return;
            }
        }

        const fullAddress = `${deliveryAddress.house}, ${deliveryAddress.area}, ${deliveryAddress.city}, ${deliveryAddress.state} - ${deliveryAddress.pincode}`;

        const orderData: Omit<Order, 'id' | 'date' | 'status' | 'subtotal' | 'total' | 'deliveryCharge' | 'bundleDiscount'> = {
            customerName: deliveryAddress.name,
            customerEmail: deliveryAddress.email,
            customerPhone: deliveryAddress.contactNumber,
            address: fullAddress,
            items: cart,
            discount: 0,
            paymentMethod: selectedPaymentMethod === 'cod' ? 'COD' : 'UPI',
            paymentStatus: 'Pending',
            ...(selectedPaymentMethod === 'upi' && { 
                paymentReferenceId: upiTransactionId.trim(),
                customerUpiId: customerUpiId.trim(),
                transactionTime: new Date().toISOString() 
            }),
        };

        addOrder(orderData);
        
        // For confirmation screen, create a temporary final order object
        const tempFinalOrder: Order = {
            ...orderData,
            id: `ORD-${Date.now()}`,
            date: new Date().toISOString(),
            status: 'Placed',
            subtotal: cartSubtotal,
            bundleDiscount: cartBundleDiscount,
            deliveryCharge: cartDeliveryCost,
            total: cartFinalTotal,
        };

        setFinalOrder(tempFinalOrder);
        clearCart();
        setIsOrderPlaced(true);
    };
    
    if (cart.length === 0 && !isOrderPlaced) {
        navigate('/cart');
        return null;
    }

    if (isOrderPlaced) {
        const isUpiPending = finalOrder?.paymentMethod === 'UPI' && finalOrder?.paymentStatus === 'Pending';
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="max-w-md mx-auto bg-white p-10 rounded-lg shadow-lg">
                     <svg className="mx-auto h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h1 className="text-3xl font-bold text-accent mt-4">
                         {isUpiPending ? "Order Placed Successfully!" : "Order Confirmed!"}
                    </h1>
                    <p className="text-text-light mt-2">
                        {isUpiPending
                            ? `Thank you! Your order #${finalOrder?.id} has been placed. We will process it as soon as our team verifies your UPI payment.`
                            : "Thank you for your purchase. Your order is being processed and will be shipped soon."
                        }
                    </p>
                    <Link to="/orders" className="mt-4 mr-4 inline-block bg-secondary text-accent font-bold py-2 px-6 rounded-lg hover:bg-opacity-90">
                        View My Orders
                    </Link>
                    <Link to="/shop" className="mt-6 inline-block bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-opacity-90">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-extrabold text-center text-accent mb-8 font-poppins">Checkout</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-md">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold text-accent">Shipping Information</h2>
                            <Link to="/edit-address" className="font-semibold text-primary hover:text-teal-700">
                                Edit Full Address
                            </Link>
                        </div>
                        <div className="p-4 border rounded-lg bg-gray-50 text-text-light">
                            <p className="font-bold text-text-dark">{deliveryAddress.name} ({deliveryAddress.contactNumber})</p>
                            <p>{deliveryAddress.house}, {deliveryAddress.area}, {deliveryAddress.city}, {deliveryAddress.state} - {deliveryAddress.pincode}</p>
                        </div>
                       
                         <h2 className="text-2xl font-bold text-accent mb-6 pt-8">Payment Details</h2>

                        {paymentMessage && (
                            <div className="p-4 mb-4 text-sm text-yellow-800 bg-yellow-100 rounded-lg border border-yellow-300 flex items-start gap-3">
                                <AlertTriangleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold">Payment Restriction</h3>
                                    <p>{paymentMessage}</p>
                                </div>
                            </div>
                        )}

                         <fieldset>
                            <legend className="text-base font-medium text-gray-900">Select Payment Method</legend>
                            <div className="mt-4 space-y-4">
                                <div 
                                    className={`flex items-start p-4 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors ${isCodDisabled ? 'bg-gray-100 opacity-60 cursor-not-allowed' : ''}`}
                                    title={isCodDisabled ? "COD unavailable for orders above ₹4000." : ""}
                                >
                                    <input
                                        id="cod"
                                        name="payment-method"
                                        type="radio"
                                        checked={paymentMethod === 'cod'}
                                        onChange={() => setPaymentMethod('cod')}
                                        disabled={isCodDisabled}
                                        className="focus:ring-primary h-4 w-4 text-primary border-gray-300 mt-1"
                                    />
                                    <div className="ml-3 text-sm">
                                      <label htmlFor="cod" className={`font-medium text-gray-700 ${isCodDisabled ? 'cursor-not-allowed' : ''}`}>
                                          Cash on Delivery (COD)
                                      </label>
                                      <p className="text-gray-500">Pay with cash upon delivery of your order.</p>
                                    </div>
                                </div>
                                
                                <div className={`flex items-start p-4 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors`}>
                                    <input
                                        id="upi"
                                        name="payment-method"
                                        type="radio"
                                        checked={paymentMethod === 'upi'}
                                        onChange={() => setPaymentMethod('upi')}
                                        className="focus:ring-primary h-4 w-4 text-primary border-gray-300 mt-1"
                                    />
                                    <div className="ml-3 text-sm flex-grow">
                                        <label htmlFor="upi" className={`font-medium text-gray-700`}>
                                            UPI / QR Code
                                        </label>
                                        <p className="text-gray-500">Scan QR, pay, enter Transaction ID, then place order.</p>
                                        {paymentMethod === 'upi' && (
                                            <div className="mt-4 flex flex-col md:flex-row gap-6 items-start">
                                                <div className="text-center flex-shrink-0">
                                                    {qrCodeUrl ? (
                                                        <img src={qrCodeUrl} alt="UPI QR Code" className="w-48 h-48 object-contain border rounded-lg p-1 bg-white"/>
                                                    ) : (
                                                        <div className="w-48 h-48 flex items-center justify-center border rounded-lg bg-gray-100 text-center p-4">
                                                            <p className="text-sm text-red-600">Admin has not configured the QR Code for payment.</p>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-4 flex-grow w-full">
                                                    <div className="p-4 rounded-lg bg-light-teal border border-primary/20">
                                                        <p className="font-semibold text-accent">Pay to:</p>
                                                        <p><strong>Name:</strong> {upiName || 'Not configured'}</p>
                                                        <p><strong>UPI ID:</strong> {upiId || 'Not configured'}</p>
                                                    </div>
                                                    <div className="text-gray-600">
                                                        <p className="font-semibold">Instructions:</p>
                                                        <ol className="list-decimal list-inside text-sm space-y-1 mt-1">
                                                            <li>Scan QR or use the UPI ID to pay <strong>₹{cartFinalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>.</li>
                                                            <li>After payment, find the <strong>Transaction ID</strong> in your app.</li>
                                                            <li>Enter the Transaction ID and <strong>Your UPI ID</strong> in the fields below.</li>
                                                        </ol>
                                                    </div>
                                                    <div className="space-y-4">
                                                        <div>
                                                            <label htmlFor="upi-tx-id" className="block text-sm font-medium text-gray-700">UPI Transaction ID</label>
                                                            <input
                                                                type="text"
                                                                id="upi-tx-id"
                                                                value={upiTransactionId}
                                                                onChange={(e) => setUpiTransactionId(e.target.value)}
                                                                placeholder="Enter ID from your payment app"
                                                                required={paymentMethod === 'upi'}
                                                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                                            />
                                                        </div>
                                                        <div>
                                                            <label htmlFor="customer-upi-id" className="block text-sm font-medium text-gray-700">Your UPI ID (from which you paid)</label>
                                                            <input
                                                                type="text"
                                                                id="customer-upi-id"
                                                                value={customerUpiId}
                                                                onChange={(e) => setCustomerUpiId(e.target.value)}
                                                                placeholder="e.g., yourname@okbank"
                                                                required={paymentMethod === 'upi'}
                                                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                                            />
                                                        </div>
                                                    </div>
                                                    <p className="text-xs text-gray-500">
                                                        Your transaction ID is safe and used only for payment verification.
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </fieldset>

                         <button type="submit" disabled={!paymentMethod || (isCodDisabled && paymentMethod === 'cod')} className="w-full mt-6 bg-accent text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 hover:bg-primary disabled:bg-gray-400 disabled:cursor-not-allowed">
                            Place Order
                        </button>
                    </form>
                </div>
                <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-6 sticky top-28">
                     <h2 className="text-2xl font-bold text-accent border-b pb-4 mb-4">Your Order</h2>
                     <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                        {cart.map(item => (
                             <div key={item.id} className="flex justify-between items-start gap-2">
                                <img src={item.imageUrls[0]} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                                <div className="flex-grow">
                                    <p className="font-semibold text-text-dark">{item.name}</p>
                                    <p className="text-sm text-text-light">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-semibold text-text-dark">₹{(item.sellingPrice * item.quantity).toLocaleString('en-IN')}</p>
                            </div>
                        ))}
                     </div>
                     <div className="space-y-2 mt-4 pt-4 border-t">
                        <div className="flex justify-between">
                            <span className="text-text-light">Subtotal</span>
                            <span>₹{cartSubtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        {cartBundleDiscount > 0 && (
                            <div className="flex justify-between text-green-600">
                                <span className="text-text-light">Bundle Savings</span>
                                <span className="font-semibold">- ₹{cartBundleDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                        )}
                        <div className="flex justify-between items-center">
                            <span className="text-text-light">Delivery</span>
                            <span>{cartDeliveryCost > 0 ? `₹${cartDeliveryCost.toLocaleString('en-IN')}` : 'FREE'}</span>
                        </div>
                     </div>
                     {freeDeliveryReason && (
                           <div className="mt-4 text-center p-2 bg-green-100 text-green-700 font-bold rounded-md">
                                {freeDeliveryReason === 'MIN_SPEND' && "🎉 You've unlocked FREE Delivery!"}
                                {freeDeliveryReason === 'MIN_QUANTITY' && (
                                    cartDeliveryCost === 0 
                                        ? `🎉 FREE DELIVERY UNLOCKED! (Buy ${minQuantityForFreeDelivery} Offer)`
                                        : `🎉 Free delivery applied for eligible items! (Buy ${minQuantityForFreeDelivery} Offer)`
                                )}
                           </div>
                        )}
                     <div className="flex justify-between items-center font-extrabold text-2xl mt-4 pt-4 border-t">
                        <span className="text-accent">Total</span>
                        <span className="text-primary">₹{cartFinalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;