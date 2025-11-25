import React, { useEffect, useState, useRef, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { DollarSignIcon, ClipboardListIcon, CheckCircleIcon, XCircleIcon, PackageIcon } from '../../components/icons';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler, ArcElement, PieController } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler, ArcElement, PieController);

// Custom hook for animated counter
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
    const displayValue = isNumeric ? `${prefix}${animatedValue?.toLocaleString()}` : value;

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50 transform hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center">
            <div className={`p-4 rounded-full`} style={{ backgroundColor: `${color}20`, color: color }}>
                {icon}
            </div>
            <div className="ml-4">
                <p className="text-lg font-semibold text-gray-600">{title}</p>
                <p className="text-3xl font-bold text-gray-800 font-poppins">{displayValue}</p>
            </div>
        </div>
    );
}

const isToday = (someDate: Date) => {
    const today = new Date();
    return someDate.getDate() === today.getDate() &&
        someDate.getMonth() === today.getMonth() &&
        someDate.getFullYear() === today.getFullYear();
}

const AdminDashboardPage: React.FC = () => {
    const { orders, products } = useAppContext();

    const stats = useMemo(() => {
        const todayOrders = orders.filter(o => isToday(new Date(o.date)));
        
        const todayProfit = todayOrders.reduce((sum, order) => {
            const orderProfit = order.items.reduce((itemSum, item) => {
                const productDetails = products.find(p => p.id === item.id);
                if (!productDetails) return itemSum;
                const profitPerItem = productDetails.sellingPrice - productDetails.costOfProduct;
                return itemSum + (profitPerItem * item.quantity);
            }, 0);
            return sum + orderProfit;
        }, 0);

        return {
            totalProducts: products.length,
            totalStock: products.reduce((sum, p) => sum + p.stock, 0),
            todayOrdersCount: todayOrders.length,
            todayRevenue: todayOrders.reduce((sum, o) => sum + o.total, 0),
            todayProfit: todayProfit,
        };
    }, [orders, products]);
    
    const paymentData = useMemo(() => {
        const cod = orders.filter(o => o.paymentMethod === 'COD').length;
        const upi = orders.filter(o => o.paymentMethod === 'UPI').length;
        return {
            labels: ['Cash on Delivery', 'UPI Payment'],
            datasets: [{
                data: [cod, upi],
                backgroundColor: ['#FF9800', '#4CAF50'],
                borderColor: ['#FFFFFF'],
                borderWidth: 2,
            }],
        };
    }, [orders]);

    const orderStatusData = useMemo(() => {
        const statuses = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        const counts = statuses.map(status => orders.filter(o => o.status === status).length);
        return {
            labels: statuses,
            datasets: [{
                label: 'Orders',
                data: counts,
                backgroundColor: ['#2196F3', '#FFC107', '#00BCD4', '#4CAF50', '#F44336'],
                borderRadius: 4,
            }]
        };
    }, [orders]);

    const pieChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' as const },
        },
    };
    
    const barChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { 
            y: { beginAtZero: true, grid: { display: false } },
            x: { grid: { display: false } }
        },
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div>
                <h1 className="text-3xl font-bold font-poppins" style={{ color: '#007C91' }}>Dashboard Overview</h1>
                <p className="text-text-light mt-1">
                   Here's a real-time snapshot of your store's performance.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard title="Today’s Revenue" value={stats.todayRevenue} prefix="₹" icon={<DollarSignIcon className="w-7 h-7" />} color="#007C91" />
                <StatCard title="Today’s Profit" value={stats.todayProfit} prefix="₹" icon={<DollarSignIcon className="w-7 h-7" />} color="#4CAF50" />
                <StatCard title="Today’s Orders" value={stats.todayOrdersCount} icon={<ClipboardListIcon className="w-7 h-7" />} color="#2196F3" />
                <StatCard title="Total Products" value={stats.totalProducts} icon={<PackageIcon className="w-7 h-7" />} color="#FF9800" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                 <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Order Status Distribution</h2>
                    <div className="h-80">
                         <Bar options={barChartOptions as any} data={orderStatusData} />
                    </div>
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border border-gray-200/50">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Methods</h2>
                     <div className="h-80">
                        <Pie options={pieChartOptions} data={paymentData} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardPage;