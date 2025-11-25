
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { DollarSignIcon, ClipboardListIcon, PackageIcon, ShoppingCartIcon } from '../../components/icons';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

// --- Helper Functions ---
const formatDate = (date: Date) => date.toISOString().split('T')[0];

const calculateGrowth = (current: number, previous: number) => {
    if (previous === 0) {
        return current > 0 ? 100 : 0; // Or Infinity, depending on desired representation
    }
    return ((current - previous) / previous) * 100;
};

// --- Reusable Components ---
const useAnimatedCounter = (targetValue: number, duration = 1500) => {
    const [count, setCount] = useState<number>(0);
    const countRef = useRef(0);
    const frameRef = useRef<number | null>(null);

    useEffect(() => {
        let startTime: number;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            const currentVal = Math.floor(percentage * targetValue);
            
            if (countRef.current !== currentVal) {
                countRef.current = currentVal;
                setCount(currentVal);
            }

            if (progress < duration) {
                frameRef.current = requestAnimationFrame(animate);
            }
        };
        frameRef.current = requestAnimationFrame(animate);

        return () => {
            if(frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, [targetValue, duration]);

    return count;
};


const StatCard: React.FC<{ title: string; value: number | string; icon: React.ReactNode; prefix?: string; color: string; }> = ({ title, value, icon, prefix = '', color }) => {
    const isNumeric = typeof value === 'number';
    const animatedValue = isNumeric ? useAnimatedCounter(value) : null;
    const displayValue = isNumeric ? `${prefix}${animatedValue?.toLocaleString('en-IN')}` : value;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50 transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex items-center">
            <div className={`p-4 rounded-full`} style={{ backgroundColor: `${color}20`, color: color }}>
                {icon}
            </div>
            <div className="ml-4">
                <p className="text-md font-semibold text-gray-600">{title}</p>
                <p className="text-3xl font-bold text-gray-800 font-poppins">{displayValue}</p>
            </div>
        </div>
    );
}

const DateRangePicker: React.FC<{ onDateChange: (start: Date, end: Date) => void }> = ({ onDateChange }) => {
    const [activeButton, setActiveButton] = useState('30d');
    const [customStart, setCustomStart] = useState('');
    const [customEnd, setCustomEnd] = useState('');

    const setRange = (days: number, label: string) => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - (days - 1));
        onDateChange(start, end);
        setActiveButton(label);
        setCustomStart('');
        setCustomEnd('');
    };
    
    const setMonth = (label: string) => {
        const end = new Date();
        const start = new Date(end.getFullYear(), end.getMonth(), 1);
        onDateChange(start, end);
        setActiveButton(label);
        setCustomStart('');
        setCustomEnd('');
    }

    useEffect(() => {
        // Set initial range to last 30 days
        setRange(30, '30d');
    }, []);
    
    useEffect(() => {
        if(customStart && customEnd) {
             const start = new Date(customStart);
             const end = new Date(customEnd);
             if(start <= end) {
                 onDateChange(start, end);
                 setActiveButton('custom');
             }
        }
    }, [customStart, customEnd]);

    const buttonClass = (label: string) => `px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${activeButton === label ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100'}`;

    return (
        <div className="bg-white/70 backdrop-blur-sm p-4 rounded-xl shadow-md flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
                <button onClick={() => setRange(7, '7d')} className={buttonClass('7d')}>Last 7 Days</button>
                <button onClick={() => setRange(30, '30d')} className={buttonClass('30d')}>Last 30 Days</button>
                <button onClick={() => setRange(90, '90d')} className={buttonClass('90d')}>Last 90 Days</button>
                <button onClick={() => setMonth('thisMonth')} className={buttonClass('thisMonth')}>This Month</button>
            </div>
            <div className="flex items-center gap-2">
                <input type="date" value={customStart} onChange={e => setCustomStart(e.target.value)} className="p-2 border rounded-lg text-sm" />
                <span className="text-gray-500">to</span>
                <input type="date" value={customEnd} onChange={e => setCustomEnd(e.target.value)} className="p-2 border rounded-lg text-sm" />
            </div>
        </div>
    );
};


// --- Main Dashboard Component ---
const AdminAnalyticsPage: React.FC = () => {
    const today = new Date();
    const thirtyDaysAgo = new Date(new Date().setDate(today.getDate() - 29));
    
    const [startDate, setStartDate] = useState<Date>(thirtyDaysAgo);
    const [endDate, setEndDate] = useState<Date>(today);
    
    const { orders, products, categories } = useAppContext();

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const orderDate = new Date(order.date);
            // Normalize dates to ignore time component for comparison
            const orderDay = new Date(orderDate.getFullYear(), orderDate.getMonth(), orderDate.getDate());
            const startDay = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
            const endDay = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
            return orderDay >= startDay && orderDay <= endDay;
        });
    }, [orders, startDate, endDate]);

    const analyticsData = useMemo(() => {
        const totalSales = filteredOrders.reduce((sum, order) => sum + order.total, 0);
        const totalProfit = filteredOrders.reduce((sum, order) => {
            const orderProfit = order.items.reduce((itemSum, item) => {
                const product = products.find(p => p.id === item.id);
                if (!product) return itemSum;
                return itemSum + (item.sellingPrice - product.costOfProduct) * item.quantity;
            }, 0);
            return sum + orderProfit;
        }, 0);
        const orderCount = filteredOrders.length;
        const avgOrderValue = orderCount > 0 ? totalSales / orderCount : 0;
        
        return { totalSales, totalProfit, orderCount, avgOrderValue };
    }, [filteredOrders, products]);
    
     const dailySalesData = useMemo(() => {
        const salesByDay: { [key: string]: number } = {};
        const dateCursor = new Date(startDate);

        while (dateCursor <= endDate) {
            salesByDay[formatDate(dateCursor)] = 0;
            dateCursor.setDate(dateCursor.getDate() + 1);
        }
        
        filteredOrders.forEach(order => {
            const dateStr = formatDate(new Date(order.date));
            if(salesByDay[dateStr] !== undefined) {
               salesByDay[dateStr] += order.total;
            }
        });

        return {
            labels: Object.keys(salesByDay),
            datasets: [{
                label: 'Sales',
                data: Object.values(salesByDay),
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                fill: true,
                tension: 0.3,
            }]
        };
    }, [filteredOrders, startDate, endDate]);
    
    const categoryPerformanceData = useMemo(() => {
        const performance: { [key: string]: { sales: number, profit: number } } = {};
        categories.forEach(c => performance[c.name] = { sales: 0, profit: 0 });

        filteredOrders.forEach(order => {
            order.items.forEach(item => {
                const product = products.find(p => p.id === item.id);
                const category = categories.find(c => c.id === item.categoryId);
                if (product && category && performance[category.name]) {
                    const profit = (item.sellingPrice - product.costOfProduct) * item.quantity;
                    performance[category.name].sales += item.sellingPrice * item.quantity;
                    performance[category.name].profit += profit;
                }
            });
        });

        return {
            labels: Object.keys(performance),
            datasets: [
                { label: 'Sales', data: Object.values(performance).map(p => p.sales), backgroundColor: 'rgba(59, 130, 246, 0.7)' },
                { label: 'Profit', data: Object.values(performance).map(p => p.profit), backgroundColor: 'rgba(16, 185, 129, 0.7)' },
            ]
        };
    }, [filteredOrders, products, categories]);

    const topProducts = useMemo(() => {
        const productStats: { [key: number]: { name: string; sales: number; profit: number; orders: number } } = {};

        filteredOrders.forEach(order => {
            order.items.forEach(item => {
                const product = products.find(p => p.id === item.id);
                if (product) {
                    if (!productStats[product.id]) {
                        productStats[product.id] = { name: product.name, sales: 0, profit: 0, orders: 0 };
                    }
                    const saleAmount = item.sellingPrice * item.quantity;
                    const profitAmount = (item.sellingPrice - product.costOfProduct) * item.quantity;
                    productStats[product.id].sales += saleAmount;
                    productStats[product.id].profit += profitAmount;
                    productStats[product.id].orders += 1; // This counts occurrences in orders, not unique orders
                }
            });
        });

        return Object.values(productStats)
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 10);
    }, [filteredOrders, products]);
    
     const performanceSummary = useMemo(() => {
        const now = new Date();
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
        const lastMonthStart = new Date(lastMonthEnd.getFullYear(), lastMonthEnd.getMonth(), 1);

        const thisMonthOrders = orders.filter(o => new Date(o.date) >= thisMonthStart);
        const lastMonthOrders = orders.filter(o => {
            const orderDate = new Date(o.date);
            return orderDate >= lastMonthStart && orderDate <= lastMonthEnd;
        });

        const calcMetrics = (orderSet: any[]) => {
            const sales = orderSet.reduce((sum, o) => sum + o.total, 0);
            const profit = orderSet.reduce((sum, o) => {
                 const orderProfit = o.items.reduce((itemSum: number, item: any) => {
                    const product = products.find(p => p.id === item.id);
                    if (!product) return itemSum;
                    return itemSum + (item.sellingPrice - product.costOfProduct) * item.quantity;
                }, 0);
                return sum + orderProfit;
            }, 0);
            return { sales, profit };
        };

        const thisMonthMetrics = calcMetrics(thisMonthOrders);
        const lastMonthMetrics = calcMetrics(lastMonthOrders);

        return {
            salesGrowth: calculateGrowth(thisMonthMetrics.sales, lastMonthMetrics.sales),
            profitGrowth: calculateGrowth(thisMonthMetrics.profit, lastMonthMetrics.profit),
        };
    }, [orders, products]);


    return (
        <div className="space-y-6 animate-fadeIn">
            <div>
                <h1 className="text-3xl font-bold font-poppins text-gray-800">eCommerce Analytics</h1>
                <p className="text-gray-500 mt-1">Analyze sales and profit data for your store.</p>
            </div>
            
            <DateRangePicker onDateChange={(start, end) => { setStartDate(start); setEndDate(end); }} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard title="Total Sales" value={analyticsData.totalSales} prefix="₹" icon={<DollarSignIcon className="w-6 h-6" />} color="#3B82F6" />
                <StatCard title="Total Profit" value={analyticsData.totalProfit} prefix="₹" icon={<DollarSignIcon className="w-6 h-6" />} color="#10B981" />
                <StatCard title="Number of Orders" value={analyticsData.orderCount} icon={<ClipboardListIcon className="w-6 h-6" />} color="#8B5CF6" />
                <StatCard title="Average Order Value" value={analyticsData.avgOrderValue} prefix="₹" icon={<ShoppingCartIcon className="w-6 h-6" />} color="#F59E0B" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Sales Trend</h2>
                    <div className="h-80"><Line options={{ responsive: true, maintainAspectRatio: false }} data={dailySalesData} /></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Performance Summary</h2>
                    <div className="space-y-4 pt-4">
                        <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <p className="text-sm font-semibold text-blue-800">This Month vs Last Month Sales</p>
                            <p className={`text-3xl font-bold ${performanceSummary.salesGrowth >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {performanceSummary.salesGrowth.toFixed(1)}%
                            </p>
                        </div>
                         <div className="bg-green-50 p-4 rounded-lg text-center">
                            <p className="text-sm font-semibold text-green-800">This Month vs Last Month Profit</p>
                            <p className={`text-3xl font-bold ${performanceSummary.profitGrowth >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {performanceSummary.profitGrowth.toFixed(1)}%
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                 <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Sales & Profit by Category</h2>
                    <div className="h-80"><Bar options={{ responsive: true, maintainAspectRatio: false, indexAxis: 'y' }} data={categoryPerformanceData} /></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50">
                     <h2 className="text-xl font-bold text-gray-800 mb-4">Top 10 Products by Sales</h2>
                     <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2">Product Name</th>
                                    <th className="px-4 py-2">Sales</th>
                                    <th className="px-4 py-2">Profit</th>
                                    <th className="px-4 py-2">Profit %</th>
                                    <th className="px-4 py-2">Orders</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topProducts.map((p) => {
                                    const profitPercentage = p.sales > 0 ? (p.profit / p.sales) * 100 : 0;
                                    return (
                                    <tr key={p.name} className="border-b hover:bg-gray-50">
                                        <td className="px-4 py-2 font-medium">{p.name}</td>
                                        <td className="px-4 py-2">₹{p.sales.toLocaleString('en-IN')}</td>
                                        <td className={`px-4 py-2 font-semibold ${p.profit >= 0 ? 'text-green-600' : 'text-red-500'}`}>₹{p.profit.toLocaleString('en-IN')}</td>
                                        <td className={`px-4 py-2 font-semibold ${p.profit >= 0 ? 'text-green-600' : 'text-red-500'}`}>{profitPercentage.toFixed(1)}%</td>
                                        <td className="px-4 py-2">{p.orders}</td>
                                    </tr>
                                )})}
                            </tbody>
                        </table>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default AdminAnalyticsPage;
