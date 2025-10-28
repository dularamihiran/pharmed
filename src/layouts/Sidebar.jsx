import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin'] },
    { path: '/companies', label: 'Companies', icon: '🏢', roles: ['admin', 'inventory_manager'] },
    { path: '/inventory', label: 'Inventory', icon: '📦', roles: ['admin', 'inventory_manager'] },
    { path: '/pharmacies', label: 'Pharmacies', icon: '🏪', roles: ['admin', 'sales_clerk'] },
    { path: '/orders', label: 'Orders', icon: '🛒', roles: ['admin', 'sales_clerk'] },
    { path: '/returns', label: 'Returns', icon: '↩️', roles: ['admin', 'sales_clerk'] },
    { path: '/settings', label: 'Settings', icon: '⚙️', roles: ['admin'] },
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  return (
    <aside className="bg-gradient-to-b from-blue-50 to-indigo-50 border-r border-blue-200 text-light-text w-64 min-h-screen p-4">
      <nav className="mt-8">
        <ul className="space-y-2">
          {filteredMenuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-blue-100 hover:text-blue-900'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
