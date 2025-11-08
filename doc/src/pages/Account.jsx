import React, { useState } from 'react'
import '../styles/Pages.css'

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'Monika',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    aadhaar: '',
    pan: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const accountTabs = [
    { id: 'profile', name: 'Personal Info', icon: '👤' },
    { id: 'security', name: 'Security', icon: '🔒' },
    { id: 'preferences', name: 'Preferences', icon: '⚙️' },
    { id: 'family', name: 'Family Members', icon: '👨‍👩‍👧‍👦' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' }
  ];

  const renderProfileTab = () => (
    <div className="tab-content">
      <div className="profile-header">
        <div className="profile-avatar">
          <span>{formData.firstName.charAt(0)}{formData.lastName.charAt(0)}</span>
        </div>
        <div className="profile-info">
          <h2>{formData.firstName} {formData.lastName}</h2>
          <p>{formData.email}</p>
          <button 
            className="btn-secondary"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="profile-form">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            disabled={!isEditing}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            disabled={!isEditing}
            className="form-textarea"
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Aadhaar Number</label>
            <input
              type="text"
              name="aadhaar"
              value={formData.aadhaar}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>PAN Number</label>
            <input
              type="text"
              name="pan"
              value={formData.pan}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input"
            />
          </div>
        </div>

        {isEditing && (
          <div className="form-actions">
            <button className="btn-primary" onClick={handleSave}>
              Save Changes
            </button>
            <button className="btn-secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="tab-content">
      <h3>Security Settings</h3>
      <div className="security-options">
        <div className="security-item">
          <div className="security-info">
            <h4>Change Password</h4>
            <p>Update your account password</p>
          </div>
          <button className="btn-primary" onClick={() => alert('Opening password change form...')}>
            Change Password
          </button>
        </div>

        <div className="security-item">
          <div className="security-info">
            <h4>Two-Factor Authentication</h4>
            <p>Add an extra layer of security</p>
          </div>
          <button className="btn-secondary" onClick={() => alert('Setting up 2FA...')}>
            Enable 2FA
          </button>
        </div>

        <div className="security-item">
          <div className="security-info">
            <h4>Login History</h4>
            <p>View your recent login activity</p>
          </div>
          <button className="btn-secondary" onClick={() => alert('Showing login history...')}>
            View History
          </button>
        </div>

        <div className="security-item">
          <div className="security-info">
            <h4>Active Sessions</h4>
            <p>Manage your active device sessions</p>
          </div>
          <button className="btn-secondary" onClick={() => alert('Managing sessions...')}>
            Manage Sessions
          </button>
        </div>
      </div>
    </div>
  );

  const renderPreferencesTab = () => (
    <div className="tab-content">
      <h3>Account Preferences</h3>
      <div className="preferences-form">
        <div className="preference-item">
          <label>Language</label>
          <select className="form-select">
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
            <option>Tamil</option>
          </select>
        </div>

        <div className="preference-item">
          <label>Theme</label>
          <select className="form-select">
            <option>Light</option>
            <option>Dark</option>
            <option>Auto</option>
          </select>
        </div>

        <div className="preference-item">
          <label>Date Format</label>
          <select className="form-select">
            <option>DD/MM/YYYY</option>
            <option>MM/DD/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>

        <div className="preference-item">
          <label>Time Zone</label>
          <select className="form-select">
            <option>IST (UTC+5:30)</option>
            <option>UTC</option>
            <option>EST</option>
          </select>
        </div>

        <button className="btn-primary" onClick={() => alert('Preferences saved!')}>
          Save Preferences
        </button>
      </div>
    </div>
  );

  const renderFamilyTab = () => (
    <div className="tab-content">
      <h3>Family Members</h3>
      <div className="family-section">
        <div className="family-header">
          <p>Manage family members under your account</p>
          <button className="btn-primary" onClick={() => alert('Adding family member...')}>
            Add Family Member
          </button>
        </div>

        <div className="family-members">
          <div style={{
            padding: '3rem',
            textAlign: 'center',
            background: '#f8f9fa',
            borderRadius: '12px',
            border: '2px dashed #dee2e6',
            color: '#6c757d'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }}>👨‍👩‍👧‍👦</div>
            <h4 style={{ marginBottom: '0.5rem' }}>No Family Members Added</h4>
            <p style={{ margin: 0 }}>Click "Add Family Member" to add family members to your account</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="tab-content">
      <h3>Notification Settings</h3>
      <div className="notifications-form">
        <div className="notification-group">
          <h4>Email Notifications</h4>
          <div className="notification-item">
            <label className="checkbox-label">
              <input type="checkbox" />
              Application status updates
            </label>
          </div>
          <div className="notification-item">
            <label className="checkbox-label">
              <input type="checkbox" />
              Document verification alerts
            </label>
          </div>
          <div className="notification-item">
            <label className="checkbox-label">
              <input type="checkbox" />
              Payment reminders
            </label>
          </div>
        </div>

        <div className="notification-group">
          <h4>SMS Notifications</h4>
          <div className="notification-item">
            <label className="checkbox-label">
              <input type="checkbox" />
              Critical updates only
            </label>
          </div>
          <div className="notification-item">
            <label className="checkbox-label">
              <input type="checkbox" />
              All notifications
            </label>
          </div>
        </div>

        <button className="btn-primary" onClick={() => alert('Notification settings saved!')}>
          Save Settings
        </button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileTab();
      case 'security': return renderSecurityTab();
      case 'preferences': return renderPreferencesTab();
      case 'family': return renderFamilyTab();
      case 'notifications': return renderNotificationsTab();
      default: return renderProfileTab();
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>👤 Account Management</h1>
        <p>Manage your account settings and preferences</p>
      </div>

      <div className="account-tabs">
        <div className="tab-navigation">
          {accountTabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>

        <div className="tab-content-container">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default Account
