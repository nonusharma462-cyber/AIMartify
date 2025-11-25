import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ChevronLeftIcon, CheckIcon } from '../components/icons';
import { DeliveryAddress } from '../types';

interface InputFieldProps {
    label: string;
    name: keyof DeliveryAddress;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    type?: string;
    placeholder?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, value, onChange, required = true, type = 'text' }) => {
    return (
        <div className="relative border-b border-gray-200 py-2 group">
            <label htmlFor={name} className="text-xs text-gray-500">{label}{required && ' *'}</label>
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full text-base text-gray-800 border-none p-0 focus:ring-0"
            />
            {value && <CheckIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />}
        </div>
    );
};


const EditAddressPage: React.FC = () => {
    const navigate = useNavigate();
    const { deliveryAddress, updateDeliveryAddress, showToast } = useAppContext();
    const [formData, setFormData] = useState<DeliveryAddress>(deliveryAddress);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateDeliveryAddress(formData);
        showToast('Address updated successfully!', 'success');
        navigate('/checkout');
    };

    return (
        <div className="bg-gray-100 min-h-full flex flex-col">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center h-16">
                        <button onClick={() => navigate(-1)} className="text-gray-600 hover:text-gray-800">
                            <ChevronLeftIcon className="w-6 h-6" />
                        </button>
                        <h1 className="text-lg font-semibold text-gray-800 ml-4">
                            EDIT DELIVERY ADDRESS
                        </h1>
                    </div>
                </div>
            </header>

            {/* Form */}
            <main className="flex-grow">
                <form id="address-form" onSubmit={handleSubmit} className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                            <InputField label="Name" name="name" value={formData.name} onChange={handleChange} />
                            <InputField label="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm space-y-4">
                        <InputField label="House no./ Building Name" name="house" value={formData.house} onChange={handleChange} />
                        <InputField label="Road Name / Area / Colony" name="area" value={formData.area} onChange={handleChange} />
                        <InputField label="Pincode" name="pincode" value={formData.pincode} onChange={handleChange} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                           <InputField label="City" name="city" value={formData.city} onChange={handleChange} />
                           <InputField label="State" name="state" value={formData.state} onChange={handleChange} />
                        </div>
                    </div>
                </form>
            </main>

            {/* Footer Button */}
            <footer className="sticky bottom-0 bg-white p-4 shadow-[0_-2px_5px_rgba(0,0,0,0.1)]">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <button
                        type="submit"
                        form="address-form"
                        onClick={handleSubmit}
                        className="w-full bg-purple-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-purple-700 transition-colors"
                    >
                        Continue
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default EditAddressPage;