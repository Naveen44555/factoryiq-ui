import React, { useState } from 'react';
import { FaSearch, FaBell, FaCog, FaUserCircle, FaSignOutAlt, FaTasks, FaExclamationCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Topbar.css';

function Topbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();

  // Mock global data for search
  const allLinks = [
    { title: 'Project Alpha', type: 'Project', path: '/projects' },
    { title: 'Project Beta', type: 'Project', path: '/projects' },
    { title: 'Daily Production Report', type: 'Report', path: '/production' },
    { title: 'Alert: Motor Overheating', type: 'Service', path: '/service' },
    { title: 'BOM Document', type: 'Document', path: '/documents' },
    { title: 'Quality Audit', type: 'Quality', path: '/quality' },
    { title: 'Supply Chain Overview', type: 'Supply', path: '/supply' }
  ];

  const searchResults = allLinks.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleDropdown = (name) => {
    setActiveDropdown(prev => prev === name ? null : name);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setSearchQuery('');
    setActiveDropdown(null);
  };

  return (
    <div className="topbar">
      
      {/* Search Section */}
      <div className="topbar-search">
        <FaSearch className="search-icon" />
        <input 
          type="text" 
          placeholder="Search factory metrics, alerts, or projects..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setActiveDropdown('search')}
        />
        
        {/* Search Dropdown */}
        {activeDropdown === 'search' && searchQuery.trim() !== '' && (
          <div className="dropdown-menu search-dropdown">
            <h4 className="dropdown-header">Search Results</h4>
            {searchResults.length > 0 ? (
              searchResults.map((res, i) => (
                <div key={i} className="dropdown-item" onClick={() => handleNavigate(res.path)}>
                  <div>
                    <strong>{res.title}</strong>
                    <span className="search-type-badge">{res.type}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="dropdown-empty">No results found for "{searchQuery}"</div>
            )}
          </div>
        )}
      </div>

      <div className="topbar-actions">
        {/* Notifications */}
        <div style={{position: 'relative'}}>
          <button className="tb-icon-btn" onClick={() => toggleDropdown('notifications')}>
            <FaBell />
            <span className="badge">3</span>
          </button>
          
          {activeDropdown === 'notifications' && (
            <div className="dropdown-menu notif-dropdown">
              <h4 className="dropdown-header">Notifications</h4>
              <div className="dropdown-item notif-item">
                <FaExclamationCircle className="notif-icon error" />
                <div>
                  <strong>Motor Overheating Alert</strong>
                  <p>Line 4 assembly motor temperature critical.</p>
                  <small>10 mins ago</small>
                </div>
              </div>
              <div className="dropdown-item notif-item">
                <FaTasks className="notif-icon success" />
                <div>
                  <strong>Project Alpha Completed</strong>
                  <p>All milestones have been reached.</p>
                  <small>2 hours ago</small>
                </div>
              </div>
              <div className="dropdown-item notif-item">
                <FaBell className="notif-icon info" />
                <div>
                  <strong>System Update</strong>
                  <p>New features available in dashboard.</p>
                  <small>Yesterday</small>
                </div>
              </div>
              <div className="dropdown-footer" onClick={() => setActiveDropdown(null)}>Mark all as read</div>
            </div>
          )}
        </div>

        {/* Settings */}
        <div style={{position: 'relative'}}>
          <button className="tb-icon-btn" onClick={() => toggleDropdown('settings')}>
            <FaCog />
          </button>
          
          {activeDropdown === 'settings' && (
            <div className="dropdown-menu settings-dropdown">
              <h4 className="dropdown-header">Settings</h4>
              <div className="dropdown-item">App Preferences</div>
              <div className="dropdown-item">User Management</div>
              <div className="dropdown-item">Integration Settings</div>
              <div className="dropdown-item">System Logs</div>
            </div>
          )}
        </div>
        
        {/* Profile */}
        <div style={{position: 'relative'}}>
          <div className="tb-user" onClick={() => toggleDropdown('profile')}>
            <div className="tb-user-avatar">AD</div>
            <div className="tb-user-info">
              <span className="tb-name">Alex Davis</span>
              <span className="tb-role">Plant Manager</span>
            </div>
          </div>
          
          {activeDropdown === 'profile' && (
            <div className="dropdown-menu profile-dropdown">
              <div className="profile-header">
                <div className="tb-user-avatar large">AD</div>
                <div>
                  <strong>Alex Davis</strong>
                  <p>alex.davis@factoryiq.com</p>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item"><FaUserCircle /> My Profile</div>
              <div className="dropdown-item"><FaCog /> Account Settings</div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item text-danger" onClick={() => handleNavigate('/login')}><FaSignOutAlt /> Sign Out</div>
            </div>
          )}
        </div>

      </div>

      {/* Global Click Handler to close dropdowns */}
      {activeDropdown && (
        <div className="dropdown-overlay" onClick={() => setActiveDropdown(null)}></div>
      )}

    </div>
  );
}

export default Topbar;
