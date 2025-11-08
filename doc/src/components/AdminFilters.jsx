import React from 'react';

const AdminFilters = ({ filterStatus, setFilterStatus }) => {
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
      {['all', 'pending', 'verified', 'rejected'].map(status => (
        <button
          key={status}
          onClick={() => setFilterStatus(status)}
          style={{
            background: filterStatus === status ? '#667eea' : '#f1f5f9',
            color: filterStatus === status ? 'white' : '#64748b',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            textTransform: 'capitalize'
          }}
        >
          {status === 'all' ? 'All Documents' : `${status} Documents`}
        </button>
      ))}
    </div>
  );
};

export default AdminFilters;
