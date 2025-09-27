import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import ShishaPage from './pages/ShishaPage';
import CafePage from './pages/CafePage';
import CheckoutPage from './pages/CheckoutPage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import DashboardPage from './pages/DashboardPage';
import AdminRoute from './components/auth/AdminRoute';
import AdminLayout from './components/Admin/AdminLayout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ManageProductsPage from './pages/admin/ManageProductsPage';
import ManageFlavorsPage from './pages/admin/ManageFlavorsPage';
import AboutUsPage from './pages/AboutUsPage';
import PackagesPage from './pages/PackagesPage';
import FlavorsPage from './pages/FlavorsPage';
import MembershipPage from './pages/MembershipPage';
import ContactPage from './pages/ContactPage';

// A new component to wrap public pages with Header and Footer
const PublicLayout = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shisha" element={<ShishaPage />} />
        <Route path="/cafe" element={<CafePage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/flavors" element={<FlavorsPage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="shisha" element={<ManageProductsPage productType="shisha" />} />
                  <Route path="cafe" element={<ManageProductsPage productType="cafe" />} />
                  <Route path="flavors" element={<ManageFlavorsPage />} />
                </Route>
              </Route>

              {/* Public Routes */}
              <Route path="/*" element={<PublicLayout />} />
            </Routes>
          </Router>
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
