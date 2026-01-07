
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import InventoryList from './pages/InventoryList';
import DataImport from './pages/DataImport';
import TransferDevice from './pages/TransferDevice';
import { Page } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('users');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'users': return <UserManagement />;
      case 'inventory': return <InventoryList />;
      case 'import': return <DataImport />;
      case 'transfer': return <TransferDevice />;
      default: return <UserManagement />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Sidebar - responsive behavior */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-0 md:w-20'} transition-all duration-300 overflow-hidden shrink-0`}>
        <Sidebar activePage={activePage} onNavigate={setActivePage} isOpen={isSidebarOpen} />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          activePage={activePage} 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        />
        <main className="flex-1 overflow-hidden">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
