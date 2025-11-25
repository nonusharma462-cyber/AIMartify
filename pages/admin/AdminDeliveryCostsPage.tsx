import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { SparklesIcon } from '../../components/icons';

const AdminShippingSettingsPage: React.FC = () => {
    const { 
        showToast, isMinQuantityRuleActive, minQuantityForFreeDelivery, updateMinQuantityRule
    } = useAppContext();
    
    const [localIsRuleActive, setLocalIsRuleActive] = useState(isMinQuantityRuleActive);
    const [localMinQuantity, setLocalMinQuantity] = useState(minQuantityForFreeDelivery);

    const handleSaveFreeDeliveryRule = () => {
        updateMinQuantityRule(localIsRuleActive, localMinQuantity);
        showToast('Free delivery rule updated!', 'success');
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-accent font-poppins">Shipping Settings</h1>
                <p className="text-text-light mt-1">Configure the free delivery rules for your store.</p>
            </div>

            <div className="max-w-2xl">
                {/* Free Delivery Rules */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold text-accent mb-4 flex items-center gap-2"><SparklesIcon className="w-6 h-6"/> Free Delivery Rules</h2>
                    <p className="text-sm text-text-light mb-4">
                        This rule allows customers to get free delivery for their entire order if they purchase a minimum quantity of a specific, pre-configured product.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <label className="font-medium text-gray-700">Enable "Buy X" Rule</label>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={localIsRuleActive} onChange={(e) => setLocalIsRuleActive(e.target.checked)} className="sr-only peer"/>
                                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Minimum Quantity for Free Delivery</label>
                            <input 
                                type="number" 
                                value={localMinQuantity} 
                                onChange={(e) => setLocalMinQuantity(parseInt(e.target.value, 10))} 
                                min="1" 
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                disabled={!localIsRuleActive}
                            />
                        </div>
                    </div>
                    <button onClick={handleSaveFreeDeliveryRule} className="w-full mt-6 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">
                        Save Rule
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminShippingSettingsPage;