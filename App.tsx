
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layouts
import MainLayout from './components/MainLayout';
import AdminLayout from './components/admin/AdminLayout';

// Main Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AIPage from './pages/AIPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import EditAddressPage from './pages/EditAddressPage';
import OrderStatusPage from './pages/OrderStatusPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminCustomersPage from './pages/admin/AdminCustomersPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';
import AdminPaymentSystemPage from './pages/admin/AdminPaymentSystemPage';
import Toast from './components/Toast';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminDatabaseResetPage from './pages/admin/AdminDatabaseResetPage';
import AdminShippingSettingsPage from './pages/admin/AdminDeliveryCostsPage';
import AdminBannerManagementPage from './pages/admin/AdminBannerManagementPage';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Toast />
      <HashRouter>
        <Routes>
          {/* Public-facing routes */}
          <Route element={<MainLayout />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/ai-search" element={<AIPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/edit-address" element={<EditAddressPage />} />
            <Route path="/orders" element={<OrderHistoryPage />} />
            <Route path="/order-status/:id" element={<OrderStatusPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          
          {/* Authentication and Admin routes */}
          <Route path="/login" element={<MainLayout allowFullWidth><LoginPage /></MainLayout>} />
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="payment-system" element={<AdminPaymentSystemPage />} />
            <Route path="shipping-settings" element={<AdminShippingSettingsPage />} />
            <Route path="banner-management" element={<AdminBannerManagementPage />} />
            <Route path="database-reset" element={<AdminDatabaseResetPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>

          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
};

export default App;