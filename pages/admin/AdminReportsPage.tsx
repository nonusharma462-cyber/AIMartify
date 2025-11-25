import React, { useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Product } from '../../types';

interface ProfitReportRow {
    product: Product;
    quantitySold: number;
    totalRevenue: number;
    totalCost: number;
    totalProfit: number;
}

const AdminReportsPage: React.FC = () => {
    const { orders, products } = useAppContext();

    const profitReportData = useMemo((): ProfitReportRow[] => {
        const productMap = new Map<number, {
            product: Product;
            quantitySold: number;
            totalRevenue: number;
        }>();

        // Initialize map with all products
        products.forEach(p => {
            productMap.set(p.id, { product: p, quantitySold: 0, totalRevenue: 0 });
        });

        // Aggregate data from completed orders
        orders.forEach(order => {
            if (order.status === 'Delivered' || order.paymentStatus === 'Paid') {
                order.items.forEach(item => {
                    if (productMap.has(item.id)) {
                        const existing = productMap.get(item.id)!;
                        existing.quantitySold += item.quantity;
                        existing.totalRevenue += item.sellingPrice * item.quantity;
                        productMap.set(item.id, existing);
                    }
                });
            }
        });

        // Calculate final metrics
        return Array.from(productMap.values()).map(data => {
            const totalCost = data.product.costOfProduct * data.quantitySold;
            const totalProfit = data.totalRevenue - totalCost;
            return {
                ...data,
                totalCost,
                totalProfit,
            };
        }).sort((a, b) => b.totalProfit - a.totalProfit); // Sort by most profitable

    }, [orders, products]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-accent font-poppins">Sales & Profit Report</h1>
                <p className="text-text-light mt-1">
                    An overview of product performance based on sales data.
                </p>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Product Name</th>
                            <th scope="col" className="px-6 py-3 text-center">Qty Sold</th>
                            <th scope="col" className="px-6 py-3 text-right">Selling Price</th>
                            <th scope="col" className="px-6 py-3 text-right">Cost Price</th>
                            <th scope="col" className="px-6 py-3 text-right">Profit / Item</th>
                            <th scope="col" className="px-6 py-3 text-right">Total Profit</th>
                        </tr>
                    </thead>
                    <tbody>
                        {profitReportData.map(row => {
                             const profitPerItem = row.product.sellingPrice - row.product.costOfProduct;
                             return (
                                <tr key={row.product.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{row.product.name}</td>
                                    <td className="px-6 py-4 text-center">{row.quantitySold}</td>
                                    <td className="px-6 py-4 text-right">₹{row.product.sellingPrice.toLocaleString('en-IN')}</td>
                                    <td className="px-6 py-4 text-right">₹{row.product.costOfProduct.toLocaleString('en-IN')}</td>
                                    <td className={`px-6 py-4 text-right font-semibold ${profitPerItem >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        ₹{profitPerItem.toLocaleString('en-IN')}
                                    </td>
                                     <td className={`px-6 py-4 text-right font-bold ${row.totalProfit >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                                        ₹{row.totalProfit.toLocaleString('en-IN')}
                                    </td>
                                </tr>
                             );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminReportsPage;
