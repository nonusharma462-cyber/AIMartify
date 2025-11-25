
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { PlusIcon, MinusIcon, Trash2Icon } from '../components/icons';

const CartPage: React.FC = () => {
    const { 
        cart, 
        updateQuantity, 
        removeFromCart, 
        categories, 
        bundleOffers,
        cartSubtotal,
        cartBundleDiscount,
        cartDeliveryCost,
        cartFinalTotal,
        freeDeliveryReason,
        minQuantityForFreeDelivery
    } = useAppContext();

    const getCategoryName = (categoryId: number) => {
        return categories.find(c => c.id === categoryId)?.name || 'Uncategorized';
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-extrabold text-center text-accent mb-8 font-poppins">Your Shopping Cart</h1>
            {cart.length === 0 ? (
                <div className="text-center bg-white p-12 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-text-dark">Your cart is empty.</h2>
                    <p className="text-text-light mt-2 mb-6">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/shop" className="bg-primary text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 space-y-4">
                        {cart.map(item => {
                            const bundle = bundleOffers.find(b => b.id === item.bundleOfferId);
                            const isBundleApplied = bundle && item.quantity >= bundle.buy;
                            const itemSubtotal = item.sellingPrice * item.quantity;
                            const itemDiscount = isBundleApplied ? itemSubtotal * (bundle.getPercentOff / 100) : 0;

                            return (
                                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-4 border-b pb-4 last:border-b-0">
                                    <img src={item.imageUrls[0]} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                                    <div className="flex-grow text-center sm:text-left">
                                        <Link to={`/product/${item.id}`} className="font-bold text-lg text-accent hover:text-primary">{item.name}</Link>
                                        <p className="text-text-light text-sm">{getCategoryName(item.categoryId)}</p>
                                        {isBundleApplied && bundle && (
                                            <p className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-md inline-block mt-1">
                                                ✨ Bundle Applied: {bundle.description}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex items-center border rounded-lg">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-l-lg"><MinusIcon className="w-5 h-5"/></button>
                                        <span className="px-4 font-bold">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-r-lg"><PlusIcon className="w-5 h-5"/></button>
                                    </div>
                                    <div className="w-28 text-center">
                                        {isBundleApplied && (
                                            <p className="text-sm text-gray-500 line-through">₹{itemSubtotal.toLocaleString('en-IN')}</p>
                                        )}
                                        <p className="font-bold text-lg text-primary">₹{(itemSubtotal - itemDiscount).toLocaleString('en-IN')}</p>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                                        <Trash2Icon className="w-6 h-6"/>
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                    <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-6 sticky top-28">
                        <h2 className="text-2xl font-bold text-accent border-b pb-4">Order Summary</h2>
                        <div className="space-y-2 mt-4">
                            <div className="flex justify-between items-center">
                                <span className="text-text-light">Subtotal</span>
                                <span className="font-semibold text-lg">₹{cartSubtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            {cartBundleDiscount > 0 && (
                                <div className="flex justify-between items-center text-green-600">
                                    <span className="text-text-light">Bundle Savings</span>
                                    <span className="font-semibold text-lg">- ₹{cartBundleDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                </div>
                            )}
                             <div className="flex justify-between items-center">
                                <span className="text-text-light">Delivery Charges</span>
                                <span className="font-semibold text-lg">{cartDeliveryCost > 0 ? `₹${cartDeliveryCost.toLocaleString('en-IN')}` : 'FREE'}</span>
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
                        <Link to="/checkout">
                            <button className="w-full mt-6 bg-accent text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 hover:bg-primary">
                                Proceed to Checkout
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
