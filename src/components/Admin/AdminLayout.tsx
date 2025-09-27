import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { LayoutDashboard, Package, Coffee, Droplets, ArrowLeft } from 'lucide-react';

const AdminLayout: React.FC = () => {
  const { t, isRTL } = useLanguage();

  const navItems = [
    { key: 'adminDashboard', path: '/admin', icon: LayoutDashboard },
    { key: 'manageShisha', path: '/admin/shisha', icon: Package },
    { key: 'manageCafe', path: '/admin/cafe', icon: Coffee },
    { key: 'manageFlavors', path: '/admin/flavors', icon: Droplets },
  ];

  return (
    <div className={`flex min-h-screen bg-gray-100 ${isRTL ? 'font-cairo' : 'font-inter'}`}>
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-2xl font-bold">{t('adminPanel')}</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/admin'}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'hover:bg-gray-700'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{t(item.key)}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <NavLink
            to="/"
            className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t('backToSite')}</span>
          </NavLink>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
