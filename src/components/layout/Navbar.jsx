import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, User, ChevronDown, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ userName, userRole, onLogout, onMenuClick }) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const notifications = [
    { id: 1, message: 'New project assignment', time: '5 min ago', unread: true },
    { id: 2, message: 'Deadline reminder', time: '1 hour ago', unread: true },
    { id: 3, message: 'Meeting scheduled', time: '2 hours ago', unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const getRoleDisplay = (role) => {
    const roleMap = {
      system_owner: 'System Owner',
      manager: 'Manager', 
      consultant: 'Consultant',
      client: 'Client'
    };
    return roleMap[role] || role;
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/login');
  };

  // Close dropdowns when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.notification-wrapper')) {
        setShowNotifications(false);
      }
      if (!e.target.closest('.profile-wrapper')) {
        setShowProfile(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      {/* Mobile Menu Button */}
      <button className="mobile-menu-btn" onClick={onMenuClick}>
        <Menu size={24} />
      </button>

      {/* Desktop Search */}
      <div className="navbar-search desktop-search">
        <Search size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Search projects, assignments, companies..."
          className="search-input"
        />
      </div>

      {/* Mobile Search Button */}
      <button 
        className="mobile-search-btn"
        onClick={() => setShowMobileSearch(!showMobileSearch)}
      >
        <Search size={20} />
      </button>

      <div className="navbar-actions">
        {/* Notifications */}
        <div className="notification-wrapper">
          <button 
            className="icon-button"
            onClick={(e) => {
              e.stopPropagation();
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="dropdown-menu notification-dropdown">
              <div className="dropdown-header">
                <h3>Notifications</h3>
                <button className="mark-read">Mark all as read</button>
              </div>
              <div className="notification-list">
                {notifications.map(notif => (
                  <div 
                    key={notif.id} 
                    className={`notification-item ${notif.unread ? 'unread' : ''}`}
                  >
                    <p className="notification-message">{notif.message}</p>
                    <span className="notification-time">{notif.time}</span>
                  </div>
                ))}
              </div>
              <div className="dropdown-footer">
                <button className="view-all">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="profile-wrapper">
          <button 
            className="profile-button"
            onClick={(e) => {
              e.stopPropagation();
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
          >
            <div className="avatar">
              <User size={18} />
            </div>
            <div className="user-info">
              <span className="user-name">{userName}</span>
              <span className="user-role">{getRoleDisplay(userRole)}</span>
            </div>
            <ChevronDown size={16} className="chevron-icon" />
          </button>

          {showProfile && (
            <div className="dropdown-menu profile-dropdown">
              <div className="profile-header">
                <div className="avatar-large">
                  <User size={24} />
                </div>
                <div>
                  <p className="profile-name">{userName}</p>
                  <p className="profile-email">user@company.com</p>
                </div>
              </div>
              <div className="profile-menu">
                <button className="profile-menu-item">My Profile</button>
                <button className="profile-menu-item">Settings</button>
                <button className="profile-menu-item">Help & Support</button>
                <hr className="menu-divider" />
                <button className="profile-menu-item logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Search Dropdown */}
      {showMobileSearch && (
        <div className="mobile-search-dropdown">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            autoFocus
          />
        </div>
      )}
    </nav>
  );
};

export default Navbar;