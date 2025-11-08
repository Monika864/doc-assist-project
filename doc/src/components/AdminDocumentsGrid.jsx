import React from 'react';

const AdminDocumentsGrid = ({ 
  filteredDocuments, 
  allDocuments, 
  filterStatus, 
  openVerificationModal 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified': return '#059669';
      case 'Pending Verification': return '#ea580c';
      case 'Rejected': return '#dc2626';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
      {filteredDocuments.length === 0 ? (
        <div style={{
          gridColumn: '1 / -1', textAlign: 'center', padding: '3rem',
          background: '#f8f9fa', borderRadius: '12px', border: '2px dashed #dee2e6'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.5 }}>📄</div>
          <h3 style={{ color: '#6c757d' }}>
            {filterStatus === 'all' ? 'No Documents Available' : `No ${filterStatus} Documents`}
          </h3>
          <p style={{ color: '#6c757d' }}>
            {allDocuments.length === 0 
              ? 'Users haven\'t uploaded any documents yet.' 
              : `No documents match the "${filterStatus}" filter.`
            }
          </p>
        </div>
      ) : (
        filteredDocuments.map(doc => (
          <div key={doc.id} style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            borderRadius: '16px',
            padding: '1.5rem',
            border: '2px solid #e2e8f0',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ color: '#1e293b', margin: 0, fontSize: '1.2rem' }}>{doc.type}</h4>
              <span style={{ 
                background: getStatusColor(doc.status), 
                color: 'white',
                padding: '0.5rem 1rem', 
                borderRadius: '20px', 
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                {doc.status === 'Verified' ? '✅' : doc.status === 'Rejected' ? '❌' : '⏳'} {doc.status}
              </span>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0.25rem 0' }}>
                📄 <strong>File:</strong> {doc.name}
              </p>
              <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0.25rem 0' }}>
                📅 <strong>Uploaded:</strong> {doc.uploadDate}
              </p>
              {doc.description && (
                <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0.25rem 0' }}>
                  📝 <strong>Description:</strong> {doc.description}
                </p>
              )}
            </div>

            {doc.status === 'Pending Verification' && (
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <button 
                  onClick={() => openVerificationModal(doc)}
                  style={{
                    background: 'linear-gradient(45deg, #059669, #047857)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    flex: 1,
                    fontWeight: '600'
                  }}
                >
                  ✅ Verify Document
                </button>
              </div>
            )}

            {(doc.status === 'Verified' || doc.status === 'Rejected') && doc.verificationDate && (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: doc.status === 'Verified' ? '#d1fae5' : '#fee2e2',
                borderRadius: '8px',
                border: `2px solid ${doc.status === 'Verified' ? '#10b981' : '#ef4444'}`
              }}>
                <p style={{ 
                  margin: '0.25rem 0', 
                  fontSize: '0.9rem', 
                  fontWeight: '600',
                  color: doc.status === 'Verified' ? '#065f46' : '#991b1b'
                }}>
                  {doc.status === 'Verified' ? '✅ Verified' : '❌ Rejected'} on {doc.verificationDate}
                </p>
                {doc.verificationComment && (
                  <p style={{ 
                    margin: '0.5rem 0', 
                    fontSize: '0.9rem',
                    color: doc.status === 'Verified' ? '#065f46' : '#991b1b'
                  }}>
                    💬 <strong>Comment:</strong> {doc.verificationComment}
                  </p>
                )}
                {doc.verifiedBy && (
                  <p style={{ 
                    margin: '0.25rem 0', 
                    fontSize: '0.8rem',
                    color: '#6b7280'
                  }}>
                    👤 Verified by: {doc.verifiedBy}
                  </p>
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDocumentsGrid;
