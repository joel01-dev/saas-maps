import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/leads', label: 'Leads' },
];

export default function Navbar() {
  const location = useLocation();
  
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="container py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">
          SaaS Maps
        </Link>
        
        <div className="flex items-center space-x-6">
          {navItems.map(item => (
            <Link
              key={item.href}
              to={item.href}
              className={location.pathname === item.href
                ? 'text-sm font-medium text-blue-600 border-b-2 border-blue-500'
                : 'text-sm font-medium text-gray-600 hover:text-gray-900'
              }
            >
              {item.label}
            </Link>
          ))}
        </div>
        
        <button className="text-sm text-gray-600 hover:text-gray-900">
          Minha Conta
        </button>
      </div>
    </nav>
  );
}