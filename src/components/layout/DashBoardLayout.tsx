// components/DashboardLayout.tsx
import { useState, type ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useDarkMode } from '../../context/DarkModeContext';
import Sidebar from '../SideBar';

interface DashboardLayoutProps {
  children?: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { isDark } = useDarkMode();

  return (
    <div className={`flex h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - always visible on desktop, toggle on mobile */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <div
          className={`flex items-center justify-between h-16 shadow px-6 ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}
        >
          <div className="flex items-center">
            <button
              className={`focus:outline-none md:hidden mr-4 ${
                isDark
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div
              className={`text-xl font-semibold ${
                isDark ? 'text-white' : 'text-gray-800'
              }`}
            >
              Welcome back, {user?.name || 'User'}!
            </div>
          </div>
          <div
            className={`text-sm capitalize ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}
          >
            {user?.role} Dashboard
          </div>
        </div>
        <div
          className={`flex-1 overflow-y-auto p-6 ${
            isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
          }`}
        >
          {/* Render either children or Outlet */}
          {children || <Outlet />}
        </div>
      </div>
    </div>
  );
}
