import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Settings, LogOut, Moon, Sun } from 'lucide-react';
import { useNewsStore } from '../store/newsStore';

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);
  const { isDarkMode, toggleDarkMode, selectedTab, setSelectedTab } = useNewsStore();

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    navigate('/login');
  };

  const tabs = [
    { id: 'home', label: 'الرئيسية', path: '/' },
    { id: 'saved', label: 'محفوظة', path: '/saved' },
    { id: 'drafts', label: 'مسودات', path: '/drafts' },
    { id: 'dashboard', label: 'لوحة التحكم', path: '/dashboard' },
  ];

  return (
    <nav className="bg-secondary border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">📰</span>
            </div>
            <h1 className="text-xl font-bold text-white hidden sm:block">تجميع الأخبار</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedTab(tab.id);
                  navigate(tab.path);
                }}
                className={`transition-colors ${
                  selectedTab === tab.id
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-gray-300 hover:text-white'
                } pb-1`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              title={isDarkMode ? 'الوضع الفاتح' : 'الوضع الداكن'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => navigate('/settings')}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors hidden sm:block"
              title="الإعدادات"
            >
              <Settings size={20} />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors hidden sm:block"
              title="تسجيل الخروج"
            >
              <LogOut size={20} />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-gray-800 rounded-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedTab(tab.id);
                  navigate(tab.path);
                  setIsOpen(false);
                }}
                className="block w-full text-right px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800"
              >
                {tab.label}
              </button>
            ))}
            <button
              onClick={() => navigate('/settings')}
              className="block w-full text-right px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800"
            >
              الإعدادات
            </button>
            <button
              onClick={handleLogout}
              className="block w-full text-right px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800"
            >
              تسجيل الخروج
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
