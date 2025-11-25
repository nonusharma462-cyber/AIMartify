
import React, { useState } from 'react';
import { useAuth } from '../../context/AppContext';

const AdminSettingsPage: React.FC = () => {
    const { changePassword } = useAuth();
    const [password, setPassword] = useState({ current: '', new: '', confirm: '' });
    const [message, setMessage] = useState({ text: '', type: 'idle' as 'idle' | 'success' | 'error' });

    const handlePasswordChange = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage({ text: '', type: 'idle' });

        if (password.new !== password.confirm) {
            setMessage({ text: 'Error: New passwords do not match.', type: 'error' });
            return;
        }
        if (password.new.length < 8) {
            setMessage({ text: 'Error: New password must be at least 8 characters long.', type: 'error' });
            return;
        }

        const success = changePassword(password.current, password.new);

        if (success) {
            setMessage({ text: 'Password updated successfully!', type: 'success' });
            setPassword({ current: '', new: '', confirm: '' });
        } else {
            setMessage({ text: 'Error: Current password is incorrect.', type: 'error' });
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPassword(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-8 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-accent font-poppins">Settings</h1>

            {/* Change Password Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-accent mb-4">Change Admin Password</h2>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                    <InputField label="Current Password" name="current" type="password" value={password.current} onChange={handleInputChange} />
                    <InputField label="New Password" name="new" type="password" value={password.new} onChange={handleInputChange} />
                    <InputField label="Confirm New Password" name="confirm" type="password" value={password.confirm} onChange={handleInputChange} />
                    
                    {message.text && (
                        <p className={`text-sm text-center p-3 rounded-lg ${
                            message.type === 'success' ? 'bg-green-100 text-green-700' :
                            message.type === 'error' ? 'bg-red-100 text-red-600' : ''
                        }`}>{message.text}</p>
                    )}

                    <div className="flex justify-end">
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90">
                            Update Password
                        </button>
                    </div>
                </form>
            </div>
            
            {/* Other settings */}
             <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-accent mb-4">Site Configuration</h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <p>Enable AI Page Visibility</p>
                         <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" value="" className="sr-only peer" defaultChecked/>
                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                     <InputField label="Site Logo URL" name="logo" type="text" value="/vite.svg" onChange={() => {}} />
                     <InputField label="Homepage Banner Image URL" name="banner" type="text" value="" onChange={() => {}} required={false} />

                     <div className="flex justify-end">
                        <button type="button" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90" onClick={() => alert('Settings saved (demo)!')}>
                            Save Site Settings
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};


const InputField: React.FC<{label: string, name: string, value: string, onChange: any, type?: string, required?: boolean}> = ({label, name, value, onChange, type='text', required = true}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <input 
            type={type} 
            name={name} 
            value={value} 
            onChange={onChange} 
            required={required} 
            className="mt-1 block w-full px-3 py-2.5 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary text-[15px]"
        />
    </div>
);


export default AdminSettingsPage;
