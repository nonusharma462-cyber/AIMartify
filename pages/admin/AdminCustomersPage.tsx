
import React from 'react';
import { UsersIcon } from '../../components/icons';

const AdminCustomersPage: React.FC = () => {
    // This is a placeholder page. In a real application, you would fetch and display customer data.
    const customers = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com', totalOrders: 5, totalSpent: 12500 },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', totalOrders: 3, totalSpent: 8500 },
        { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', totalOrders: 8, totalSpent: 21000 },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-accent font-poppins">Manage Customers</h1>
            </div>
             <div className="bg-white rounded-lg shadow-md p-6 text-center">
                 <UsersIcon className="w-12 h-12 mx-auto text-primary mb-4" />
                <h2 className="text-xl font-semibold text-accent">Customer Management</h2>
                <p className="text-text-light mt-2">
                    This section is under construction. Soon you will be able to view and manage your customer data here.
                </p>
            </div>
             <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Email</th>
                            <th scope="col" className="px-6 py-3">Total Orders</th>
                            <th scope="col" className="px-6 py-3">Total Spent</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(customer => (
                             <tr key={customer.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{customer.name}</td>
                                <td className="px-6 py-4">{customer.email}</td>
                                <td className="px-6 py-4">{customer.totalOrders}</td>
                                <td className="px-6 py-4">₹{customer.totalSpent.toLocaleString('en-IN')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
    );
};

export default AdminCustomersPage;