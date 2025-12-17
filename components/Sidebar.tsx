import React from 'react';
import { LayoutDashboard, PieChart, Settings, LogOut, Library } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, onLogout }) => {
  return (
    <div className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 z-10 transition-all duration-300 shadow-xl">
      <div className="flex items-center gap-3 p-6 border-b border-slate-700">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Library size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-none">JizPI ARM</h1>
          <span className="text-xs text-slate-400">Admin Panel</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        <button
          onClick={() => onChangeView(ViewState.DASHBOARD)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === ViewState.DASHBOARD
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Boshqaruv Paneli</span>
        </button>

        <button
          onClick={() => onChangeView(ViewState.ANALYTICS)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === ViewState.ANALYTICS
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <PieChart size={20} />
          <span className="font-medium">Statistika</span>
        </button>

        <button
          onClick={() => onChangeView(ViewState.SETTINGS)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === ViewState.SETTINGS
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Settings size={20} />
          <span className="font-medium">Sozlamalar</span>
        </button>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 hover:text-red-300 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Chiqish</span>
        </button>
      </div>
    </div>
  );
};