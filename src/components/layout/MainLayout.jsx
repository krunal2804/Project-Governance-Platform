import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import './MainLayout.css';

const MainLayout = ({ children, userRole, userName, onLogout }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setIsMobileSidebarOpen(true);
  };

  const handleCloseMobile = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className="main-layout">
      <Sidebar 
        userRole={userRole} 
        onLogout={onLogout}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={handleCloseMobile}
      />
      
      <div className="main-content-wrapper">
        <Navbar 
          userName={userName} 
          userRole={userRole} 
          onLogout={onLogout}
          onMenuClick={handleMenuClick}
        />
        
        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;