





import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AppContext';
import { LayoutGridIcon, TagIcon, PackageIcon, ClipboardListIcon, SettingsIcon, LogOutIcon, UsersIcon, FileTextIcon, LogoIcon, CreditCardIcon, BarChart2Icon, AlertTriangleIcon, TruckIcon, ImageIcon } from '../icons';

interface SidebarProps {
    isCollapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed }) => {
    const { logout } = useAuth();

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
            isActive
                ? 'bg-blue-500/20 text-blue-800 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                : 'text-gray-200 hover:bg-white/20 hover:text-white'
        } ${isCollapsed ? 'justify-center' : ''}`;

    const navItems = [
        { to: "/admin/dashboard", icon: LayoutGridIcon, label: "Dashboard" },
        { to: "/admin/analytics", icon: BarChart2Icon, label: "Analytics" },
        { to: "/admin/products", icon: PackageIcon, label: "Products" },
        { to: "/admin/orders", icon: ClipboardListIcon, label: "Orders" },
        { to: "/admin/payment-system", icon: CreditCardIcon, label: "Payment System" },
        { to: "/admin/shipping-settings", icon: TruckIcon, label: "Shipping Settings" },
        { to: "/admin/banner-management", icon: ImageIcon, label: "Banner Management" },
        { to: "/admin/customers", icon: UsersIcon, label: "Customers" },
        { to: "/admin/categories", icon: TagIcon, label: "Categories" },
        { to: "/admin/reports", icon: FileTextIcon, label: "Reports" },
        { to: "/admin/database-reset", icon: AlertTriangleIcon, label: "Database Reset" },
        { to: "/admin/settings", icon: SettingsIcon, label: "Settings" },
    ];

    return (
        <aside className={`fixed top-0 left-0 h-full bg-gradient-to-b from-gray-800 to-gray-900 text-white flex flex-col transition-all duration-300 z-30 ${isCollapsed ? 'w-20' : 'w-64'}`}>
            <div className={`px-6 py-5 border-b border-gray-700 flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'}`}>
                 <Link to="/" className="flex items-center gap-2 text-xl font-poppins font-bold text-white">
                    <LogoIcon className="w-8 h-8 flex-shrink-0" />
                    {!isCollapsed && <span className="transition-opacity duration-200">AIMartify</span>}
                </Link>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map(item => (
                    <NavLink key={item.to} to={item.to} className={navLinkClass}>
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        {!isCollapsed && <span className="ml-3 transition-opacity duration-200">{item.label}</span>}
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-700">
                <button
                    onClick={logout}
                    className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors ${isCollapsed ? 'justify-center' : ''}`}
                >
                    <LogOutIcon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span className="ml-3 transition-opacity duration-200">Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;