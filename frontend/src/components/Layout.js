import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Search, Bell, Mail, User, Twitter, LogOut } from 'lucide-react';
import TrendingPanel from './TrendingPanel';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Search, label: 'Explore', path: '/explore' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Mail, label: 'Messages', path: '/messages' },
    { icon: User, label: 'Profile', path: `/profile/${user?.username}` }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto flex">
        {/* Left Sidebar - Navigation */}
        <div className="w-20 xl:w-64 sticky top-0 h-screen flex flex-col justify-between border-r border-gray-200 p-4">
          <div>
            <div className="mb-6 p-3">
              <Twitter className="w-8 h-8 text-blue-500" />
            </div>
            
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || 
                  (item.path.includes('/profile') && location.pathname.includes('/profile'));
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center space-x-4 w-full p-3 rounded-full transition-colors ${
                      isActive ? 'font-bold' : 'font-normal'
                    } hover:bg-gray-100`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="hidden xl:inline text-xl">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <button className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full py-3 px-6 transition-colors hidden xl:block">
              Tweet
            </button>
            <button className="mt-4 w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full flex items-center justify-center xl:hidden">
              <Twitter className="w-5 h-5" />
            </button>
          </div>

          {/* User Profile Section */}
          <div className="mt-auto">
            <div className="flex items-center justify-between p-3 hover:bg-gray-100 rounded-full cursor-pointer transition-colors">
              <div className="flex items-center space-x-3">
                <img
                  src={user?.avatar}
                  alt={user?.displayName}
                  className="w-10 h-10 rounded-full"
                />
                <div className="hidden xl:block">
                  <p className="font-semibold text-sm">{user?.displayName}</p>
                  <p className="text-gray-500 text-sm">@{user?.username}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="hidden xl:block text-gray-500 hover:text-red-500"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-2xl border-r border-gray-200">
          <Outlet />
        </div>

        {/* Right Sidebar - Trending & Suggestions */}
        <div className="hidden lg:block w-80 xl:w-96 p-4">
          <TrendingPanel />
        </div>
      </div>
    </div>
  );
};

export default Layout;