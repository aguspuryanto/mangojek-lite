
import React from 'react';
import { Bell, User } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { Screen } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
  hideNav?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeScreen, setActiveScreen, hideNav }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-xl overflow-hidden relative">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-green-600 p-1.5 rounded-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">OjekGo</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-500 hover:text-green-600 relative">
            <Bell size={24} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button 
            onClick={() => setActiveScreen('PROFILE')}
            className="text-gray-500 hover:text-green-600"
          >
            <User size={24} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto hide-scrollbar bg-gray-50">
        {children}
      </main>

      {/* Bottom Nav */}
      {!hideNav && (
        <nav className="flex justify-around items-center py-2 bg-white border-t border-gray-100 shrink-0 pb-safe">
          {NAV_ITEMS.map((item) => {
            const isActive = activeScreen === item.id || (item.id === 'HOME' && ['SEARCH', 'ORDERING', 'ACTIVE_RIDE'].includes(activeScreen));
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id as Screen)}
                className={`flex flex-col items-center gap-1 p-2 transition-colors ${
                  isActive ? 'text-green-600 font-bold' : 'text-gray-400'
                }`}
              >
                {item.icon}
                <span className="text-[10px]">{item.label}</span>
                {isActive && <div className="w-1 h-1 bg-green-600 rounded-full mt-0.5" />}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};

export default Layout;
