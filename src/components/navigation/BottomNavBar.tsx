import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const BottomNavBar: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/journey', label: 'Journey', icon: 'timeline' },
    { path: '/profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <nav className="bg-surface-container border-t border-outline-variant fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-50 flex justify-around items-center px-4 h-20 rounded-t-xl shadow-lg">
      {navItems.map((item) => {
        const isActive = currentPath === item.path;
        return (
          <Link
            key={item.path}
            to={item.path === '/journey' || item.path === '/profile' ? '#' : item.path}
            onClick={(e) => {
              if (item.path === '/journey' || item.path === '/profile') {
                e.preventDefault();
              }
            }}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive
                ? 'bg-primary-container text-on-primary-container rounded-full px-4 py-1 active:scale-90 duration-150'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[24px] mb-1"
              style={{ fontVariationSettings: isActive ? '"FILL" 1' : '"FILL" 0' }}
            >
              {item.icon}
            </span>
            <span className="font-label-sm text-label-sm">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
