import React from 'react';

const AdminHeader = ({ handleLogout }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
      <div>
        <h1 style={{ color: '#2c3e50', fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>
          🛡️ Admin Dashboard
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem', margin: '0.5rem 0 0 0' }}>
          Document Verification & Management System
        </p>
      </div>
      <button 
        onClick={handleLogout}
        style={{
          background: 'linear-gradient(45deg, #ef4444, #dc2626)',
          color: 'white',
          border: 'none',
          padding: '1rem 2rem',
          borderRadius: '12px',
          cursor: 'pointer',
          fontWeight: '600'
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
};

export default AdminHeader;
