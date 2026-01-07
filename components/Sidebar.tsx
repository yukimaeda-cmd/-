
import React from 'react';
import { Page } from '../types';

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'ダッシュボード', icon: 'dashboard' },
    { id: 'inventory', label: '在庫一覧', icon: 'list_alt' },
    { id: 'users', label: 'ユーザー管理', icon: 'group' },
    { id: 'reports', label: 'レポート', icon: 'analytics' },
    { id: 'settings', label: '設定', icon: 'settings' },
  ];

  return (
    <aside className="h-full bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex flex-col">
      <div className="p-5 flex items-center gap-3">
        <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-white shrink-0">
          <span className="material-symbols-outlined text-xl">inventory_2</span>
        </div>
        {isOpen && <h1 className="text-lg font-bold tracking-tight text-text-main dark:text-white whitespace-nowrap">InvManager</h1>}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as Page)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              activePage === item.id 
                ? 'bg-primary/10 text-primary dark:bg-primary/20' 
                : 'text-text-secondary dark:text-text-secondary-dark hover:bg-background-light dark:hover:bg-background-dark'
            }`}
          >
            <span className={`material-symbols-outlined text-xl ${activePage === item.id ? 'font-bold' : 'group-hover:text-primary'}`}>
              {item.icon}
            </span>
            {isOpen && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border-light dark:border-border-dark">
        <div className="flex items-center gap-3">
          <div 
            className="size-9 rounded-full bg-cover bg-center shrink-0 bg-slate-200" 
            style={{ backgroundImage: "url('https://picsum.photos/100/100?random=1')" }}
          />
          {isOpen && (
            <div className="flex flex-col min-w-0">
              <p className="text-sm font-medium text-text-main dark:text-white truncate">山田 管理者</p>
              <p className="text-xs text-text-secondary dark:text-text-secondary-dark truncate">admin@company.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
