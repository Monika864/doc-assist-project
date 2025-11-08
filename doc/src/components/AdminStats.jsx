import React from 'react';

const AdminStats = ({ allDocuments }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
      <div style={{ background: 'linear-gradient(45deg, #3b82f6, #1d4ed8)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
        <h3 style={{ margin: 0, fontSize: '2rem' }}>{allDocuments.length}</h3>
        <p style={{ margin: '0.5rem 0 0 0' }}>Total Documents</p>
      </div>
      <div style={{ background: 'linear-gradient(45deg, #f59e0b, #d97706)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
        <h3 style={{ margin: 0, fontSize: '2rem' }}>{allDocuments.filter(doc => doc.status === 'Pending Verification').length}</h3>
        <p style={{ margin: '0.5rem 0 0 0' }}>Pending Review</p>
      </div>
      <div style={{ background: 'linear-gradient(45deg, #10b981, #059669)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
        <h3 style={{ margin: 0, fontSize: '2rem' }}>{allDocuments.filter(doc => doc.status === 'Verified').length}</h3>
        <p style={{ margin: '0.5rem 0 0 0' }}>Verified</p>
      </div>
      <div style={{ background: 'linear-gradient(45deg, #ef4444, #dc2626)', color: 'white', padding: '1.5rem', borderRadius: '12px' }}>
        <h3 style={{ margin: 0, fontSize: '2rem' }}>{allDocuments.filter(doc => doc.status === 'Rejected').length}</h3>
        <p style={{ margin: '0.5rem 0 0 0' }}>Rejected</p>
      </div>
    </div>
  );
};

export default AdminStats;
