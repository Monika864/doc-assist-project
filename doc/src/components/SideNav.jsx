// src/components/SideNav.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import '../styles/SideNav.css';

const SideNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { stats } = useAppContext();
  const [expandedSections, setExpandedSections] = useState({});

  useEffect(() => {
    // Listen for custom events from Home page
    const handleOpenFeature = (event) => {
      const { feature } = event.detail;
      // Navigate to the feature page with smooth transition
      navigate(`/main/${feature}`, { replace: false });
    };

    window.addEventListener('openSideNavFeature', handleOpenFeature);

    return () => {
      window.removeEventListener('openSideNavFeature', handleOpenFeature);
    };
  }, [navigate]);

  const isActiveLink = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleFeatureClick = (featureId, e) => {
    e.preventDefault();
    // Navigate to the feature page with smooth transition
    navigate(`/main/${featureId}`, { replace: false });
  };

  const navigationItems = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: '📊',
      path: '/main/dashboard',
      description: 'Overview of your account'
    },
    {
      id: 'documents',
      title: 'Documents',
      icon: '📄',
      path: '/main/documents',
      description: 'Manage your documents',
      submenu: [
        { title: 'Upload Document', path: '/main/documents/upload', icon: '📤' },
        { title: 'My Documents', path: '/main/documents/list', icon: '📋' },
        { title: 'Verification Status', path: '/main/documents/status', icon: '✅' }
      ]
    },
    {
      id: 'eligibility',
      title: 'Eligibility Checker',
      icon: '✅',
      path: '/main/eligibility',
      description: 'Check scheme eligibility'
    },
    {
      id: 'tracking',
      title: 'Application Tracking',
      icon: '📈',
      path: '/main/tracking',
      description: 'Track your applications',
      submenu: [
        { title: 'Active Applications', path: '/main/tracking/active', icon: '🔄' },
        { title: 'Completed Applications', path: '/main/tracking/completed', icon: '✅' },
        { title: 'Application History', path: '/main/tracking/history', icon: '📜' }
      ]
    },
    {
      id: 'payments',
      title: 'Payments',
      icon: '💳',
      path: '/main/payments',
      description: 'Payment history & dues',
      submenu: [
        { title: 'Payment History', path: '/main/payments/history', icon: '📊' },
        { title: 'Pending Payments', path: '/main/payments/pending', icon: '⏳' },
        { title: 'Payment Methods', path: '/main/payments/methods', icon: '💰' }
      ]
    },
    {
      id: 'feedback',
      title: 'Feedback',
      icon: '💬',
      path: '/main/feedback',
      description: 'Share your feedback'
    },
    {
      id: 'profile',
      title: 'Profile',
      icon: '👤',
      path: '/main/profile',
      description: 'Manage your profile',
      submenu: [
        { title: 'Personal Info', path: '/main/profile/personal', icon: '👤' },
        { title: 'Family Members', path: '/main/profile/family', icon: '👨‍👩‍👧‍👦' },
        { title: 'Security Settings', path: '/main/profile/security', icon: '🔒' }
      ]
    },
    {
      id: 'offline',
      title: 'Offline Mode',
      icon: '📱',
      path: '/main/offline',
      description: 'Access offline features'
    },
    {
      id: 'benefits',
      title: 'Benefits',
      icon: '🎯',
      path: '/main/benefits',
      description: 'Available benefits'
    },
    {
      id: 'ai-assist',
      title: 'AI Assist',
      icon: '🤖',
      path: '/main/ai-assist',
      description: 'Get AI-powered help'
    },
    {
      id: 'support',
      title: 'Support',
      icon: '🆘',
      path: '/main/support',
      description: 'Help & support center',
      submenu: [
        { title: 'Help Center', path: '/main/support/help', icon: '❓' },
        { title: 'Contact Support', path: '/main/support/contact', icon: '📞' },
        { title: 'FAQ', path: '/main/support/faq', icon: '📚' }
      ]
    }
  ];

  return (
    <aside className="sidenav">

      <div className="sidenav-menu">
        {navigationItems.map((item) => (
          <div key={item.id} className="nav-item-container">
            <div className="nav-item-wrapper">
              <div 
                className={`nav-item ${isActiveLink(item.path)}`}
                title={item.description}
                onClick={(e) => handleFeatureClick(item.id, e)}
              >
                <div className="nav-item-content">
                  <div className="nav-item-left">
                    <span className="nav-icon">{item.icon}</span>
                    <div className="nav-text">
                      <span className="nav-title">{item.title}</span>
                      <span className="nav-description">{item.description}</span>
                    </div>
                  </div>
                  <div className="nav-item-right">
                    {item.submenu && (
                      <button 
                        className={`expand-btn ${expandedSections[item.id] ? 'expanded' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleSection(item.id);
                        }}
                      >
                        ▼
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {item.submenu && expandedSections[item.id] && (
                <div className="submenu">
                  {item.submenu.map((subItem, index) => (
                    <Link 
                      key={index}
                      to={subItem.path} 
                      className={`submenu-item ${isActiveLink(subItem.path)}`}
                    >
                      <span className="submenu-icon">{subItem.icon}</span>
                      <span className="submenu-title">{subItem.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="sidenav-footer">
        <div className="quick-stats">
          <div className="stat-item">
            <span className="stat-icon">📄</span>
            <div className="stat-info">
              <span className="stat-number">{stats.totalDocuments}</span>
              <span className="stat-label">Documents</span>
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-icon">📋</span>
            <div className="stat-info">
              <span className="stat-number">{stats.totalApplications}</span>
              <span className="stat-label">Applications</span>
            </div>
          </div>
        </div>
        
        <div className="help-section">
          <Link to="/main/support" className="help-link">
            <span className="help-icon">💡</span>
            Need Help?
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default SideNav;
