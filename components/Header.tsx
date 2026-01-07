
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
  activePage: Page;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, toggleSidebar }) => {
  const getTitle = () => {
    switch(activePage) {
      case 'dashboard': return 'ダッシュボード';
      case 'inventory': return '在庫一覧';
      case 'users': return 'ユーザー管理';
      case 'reports': return 'レポート';
      case 'settings': return '設定';
      case 'import': return 'データインポート';
      case 'transfer': return '端末移動登録';
      default: return 'ユーザー管理';
    }
  };

  return (
    <header className="h-14 md:h-16 flex items-center justify-between px-4 md:px-8 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark shrink-0 z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 -ml-2 rounded-lg hover:bg-background-light dark:hover:bg-background-dark transition-colors"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h2 className="text-lg font-bold text-text-main dark:text-white md:hidden">{getTitle()}</h2>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden sm:flex relative max-w-xs">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-text-secondary text-lg">search</span>
           <input 
            type="text" 
            placeholder="全体検索..." 
            className="w-full pl-10 pr-4 py-1.5 bg-background-light dark:bg-background-dark border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/50"
           />
        </div>

        <button className="relative p-2 rounded-full text-text-secondary dark:text-text-secondary-dark hover:bg-background-light dark:hover:bg-background-dark transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-surface-light dark:border-surface-dark">3</span>
        </button>
        
        <div className="h-6 w-px bg-border-light dark:bg-border-dark mx-1 hidden md:block"></div>
        
        <button className="p-2 rounded-full text-text-secondary dark:text-text-secondary-dark hover:bg-background-light dark:hover:bg-background-dark transition-colors hidden md:block">
          <span className="material-symbols-outlined">help</span>
        </button>

        <div className="md:hidden size-8 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/100/100?random=1')" }} />
      </div>
    </header>
  );
};

export default Header;
