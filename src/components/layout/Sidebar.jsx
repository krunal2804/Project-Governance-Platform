import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  Users,
  Bell,
  Settings,
  LogOut,
  Briefcase,
  FileText,
  X
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ userRole, onLogout, isMobileOpen, onCloseMobile }) => {
  const location = useLocation();

  // Menu items based on user role
  const menuItems = {
    system_owner: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: Building2, label: 'Companies', path: '/companies' },
      { icon: Briefcase, label: 'Assignments', path: '/assignments' },
      { icon: FolderKanban, label: 'Projects', path: '/projects' },
      { icon: Users, label: 'Users', path: '/users' },
      { icon: Bell, label: 'Announcements', path: '/announcements' },
      { icon: Settings, label: 'Settings', path: '/settings' }
    ],
    manager: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: Briefcase, label: 'Assignments', path: '/assignments' },
      { icon: FolderKanban, label: 'Projects', path: '/projects' },
      { icon: Users, label: 'Consultants', path: '/consultants' },
      { icon: Bell, label: 'Announcements', path: '/announcements' },
      { icon: Settings, label: 'Settings', path: '/settings' }
    ],
    consultant: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: FolderKanban, label: 'My Projects', path: '/projects' },
      { icon: Bell, label: 'Announcements', path: '/announcements' },
      { icon: FileText, label: 'Tasks', path: '/tasks' },
      { icon: Settings, label: 'Settings', path: '/settings' }
    ],
    client: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: FolderKanban, label: 'My Projects', path: '/projects' },
      { icon: FileText, label: 'Reports', path: '/reports' },
      { icon: Settings, label: 'Settings', path: '/settings' }
    ]
  };

  const currentMenu = menuItems[userRole] || menuItems.consultant;

  const handleLinkClick = () => {
    // Close mobile menu when link is clicked
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="sidebar-overlay" onClick={onCloseMobile}></div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        {/* Mobile Close Button */}
        <button className="sidebar-close-btn" onClick={onCloseMobile}>
          <X size={24} />
        </button>

        <div className="sidebar-header">
          <h2 className="sidebar-logo">PGP</h2>
          <p className="sidebar-subtitle">Project Governance</p>
        </div>

        <nav className="sidebar-nav">
          {currentMenu.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={index}
                to={item.path}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-logout" onClick={onLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;