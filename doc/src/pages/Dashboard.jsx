import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Dashboard = () => {
  const { documents, stats, getCurrentUserEmail } = useAppContext();
  const [userDocuments, setUserDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const navigate = useNavigate();

  // Load user documents and check for updates every 3 seconds
  useEffect(() => {
    const loadUserDocuments = () => {
      try {
        const currentUser = getCurrentUserEmail();
        if (!currentUser || currentUser === 'guest') {
          setUserDocuments([]);
          return;
        }

        // Load from user-specific localStorage
        const userKey = `${currentUser}_documents`; // Fixed: Added backticks for template literal
        const userDocs = JSON.parse(localStorage.getItem(userKey) || '[]');
        
        // Only update if there's a change to prevent unnecessary re-renders
        if (JSON.stringify(userDocs) !== JSON.stringify(userDocuments)) {
          console.log('📋 User documents updated:', userDocs.length);
          setUserDocuments(userDocs);
        }
      } catch (error) {
        console.error('❌ Error loading user documents:', error);
      }
    };

    // Load documents immediately
    loadUserDocuments();

    // Set up interval to check for updates every 3 seconds
    const interval = setInterval(loadUserDocuments, 3000);

    return () => clearInterval(interval);
  }, [getCurrentUserEmail]); // Remove userDocuments from dependency to prevent infinite loops

  const handleLogout = () => {
    localStorage.setItem("auth", "false");
    localStorage.removeItem("userType");
    localStorage.removeItem("currentUserEmail");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userFirstName");
    localStorage.removeItem("userLastName");
    localStorage.removeItem("authToken");
    window.dispatchEvent(new Event('userChanged'));
    navigate('/login');
  };

  const openDocumentModal = (document) => {
    setSelectedDocument(document);
    setShowDocumentModal(true);
  };

  const closeDocumentModal = () => {
    setShowDocumentModal(false);
    setSelectedDocument(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Verified': return '#28a745';
      case 'Rejected': return '#dc3545';
      case 'Pending Verification': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Verified': return '✅';
      case 'Rejected': return '❌';
      case 'Pending Verification': return '⏳';
      default: return '📄';
    }
  };

  const renderDocumentContent = (document) => {
    if (!document.fileContent) {
      return (
        <div style={{ 
          padding: '2rem', 
          textAlign: 'center', 
          color: '#666',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <p>📄 Document content not available for preview</p>
          <p>File: {document.fileName || 'Unknown'}</p>
        </div>
      );
    }

    const fileExtension = document.fileName ? document.fileName.split('.').pop().toLowerCase() : '';
    
    if (fileExtension === 'pdf') {
      return (
        <iframe
          src={document.fileContent}
          style={{
            width: '100%',
            height: '500px',
            border: 'none',
            borderRadius: '8px'
          }}
          title="Document Preview"
        />
      );
    } else if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(fileExtension)) {
      return (
        <img
          src={document.fileContent}
          alt="Document"
          style={{
            maxWidth: '100%',
            height: 'auto',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        />
      );
    } else {
      return (
        <div style={{ 
          padding: '2rem', 
          textAlign: 'center', 
          color: '#666',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <p>📄 Preview not available for this file type</p>
          <p>File: {document.fileName || 'Unknown'}</p>
          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = document.fileContent;
              link.download = document.fileName || 'document';
              link.click();
            }}
            style={{
              background: '#007bff',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            📥 Download Document
          </button>
        </div>
      );
    }
  };

  return (
    <div style={{ 
      padding: '2rem', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          borderRadius: '15px',
          color: 'white'
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2rem' }}>🏠 Dashboard</h1>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>
              Welcome back, {localStorage.getItem('userFirstName') || 'User'}!
            </p>
            <span style={{
              fontSize: '0.8rem',
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '0.25rem 0.5rem',
              borderRadius: '12px',
              display: 'inline-block',
              marginTop: '0.5rem'
            }}>
              🔄 Auto-updates every 3s
            </span>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              padding: '0.75rem 1.5rem',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.3)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            🚪 Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '1.5rem',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: 0, fontSize: '2.5rem' }}>{userDocuments.length}</h3>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>📄 Total Documents</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '1.5rem',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: 0, fontSize: '2.5rem' }}>
              {userDocuments.filter(doc => doc.status === 'Verified').length}
            </h3>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>✅ Verified Documents</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            padding: '1.5rem',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: 0, fontSize: '2.5rem' }}>
              {userDocuments.filter(doc => doc.status === 'Pending Verification').length}
            </h3>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>⏳ Pending Verification</p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            padding: '1.5rem',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center',
            boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: 0, fontSize: '2.5rem' }}>
              {userDocuments.filter(doc => doc.status === 'Rejected').length}
            </h3>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>❌ Rejected Documents</p>
          </div>
        </div>

        {/* Recent Documents */}
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '2rem',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            margin: '0 0 1.5rem 0', 
            color: '#333',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            📋 Recent Documents
            <span style={{
              fontSize: '0.8rem',
              background: '#e3f2fd',
              color: '#1976d2',
              padding: '0.25rem 0.5rem',
              borderRadius: '12px',
              fontWeight: 'normal'
            }}>
              Auto-updates every 3s
            </span>
          </h2>

          {userDocuments.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem',
              color: '#666'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
              <h3>No Documents Yet</h3>
              <p>Upload your first document to get started!</p>
              <button
                onClick={() => navigate('/documents')}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  marginTop: '1rem'
                }}
              >
                📤 Upload Document
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem'
            }}>
              {userDocuments.slice(0, 6).map((document) => (
                <div
                  key={document.id}
                  style={{
                    border: '2px solid #e9ecef',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    background: 'white',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onClick={() => openDocumentModal(document)}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <h4 style={{ 
                      margin: 0, 
                      color: '#333',
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}>
                      {getStatusIcon(document.status)} {document.type}
                    </h4>
                    <span style={{
                      background: getStatusColor(document.status),
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}>
                      {document.status}
                    </span>
                  </div>

                  <div style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    <p style={{ margin: '0.5rem 0' }}>
                      📅 <strong>Uploaded:</strong> {document.uploadDate}
                    </p>
                    
                    {document.verificationDate && (
                      <p style={{ margin: '0.5rem 0' }}>
                        🔍 <strong>Verified:</strong> {document.verificationDate}
                      </p>
                    )}
                    
                    {document.verifiedBy && (
                      <p style={{ margin: '0.5rem 0' }}>
                        👤 <strong>Verified by:</strong> {document.verifiedBy}
                      </p>
                    )}
                    
                    {document.verificationComment && (
                      <p style={{ 
                        margin: '0.5rem 0',
                        padding: '0.5rem',
                        background: '#f8f9fa',
                        borderRadius: '6px',
                        border: '1px solid #e9ecef'
                      }}>
                        💬 <strong>Comment:</strong> {document.verificationComment}
                      </p>
                    )}
                  </div>

                  <div style={{
                    marginTop: '1rem',
                    padding: '0.75rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    textAlign: 'center',
                    fontSize: '0.9rem',
                    color: '#666'
                  }}>
                    👆 Click to view document details
                  </div>
                </div>
              ))}
            </div>
          )}

          {userDocuments.length > 6 && (
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <button
                onClick={() => navigate('/documents')}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                📄 View All Documents ({userDocuments.length})
              </button>
            </div>
          )}
        </div>

        {/* Document Modal */}
        {showDocumentModal && selectedDocument && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '15px',
              padding: '2rem',
              maxWidth: '90vw',
              maxHeight: '90vh',
              overflow: 'auto',
              position: 'relative',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              <button
                onClick={closeDocumentModal}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>

              <h2 style={{ 
                margin: '0 0 1.5rem 0', 
                color: '#333',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                {getStatusIcon(selectedDocument.status)} {selectedDocument.type}
                <span style={{
                  background: getStatusColor(selectedDocument.status),
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  marginLeft: '1rem'
                }}>
                  {selectedDocument.status}
                </span>
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '2rem',
                marginBottom: '2rem'
              }}>
                <div>
                  <h4 style={{ color: '#333', marginBottom: '1rem' }}>📋 Document Information</h4>
                  <div style={{ color: '#666', lineHeight: '1.6' }}>
                    <p><strong>📅 Upload Date:</strong> {selectedDocument.uploadDate}</p>
                    <p><strong>📄 File Name:</strong> {selectedDocument.fileName || 'N/A'}</p>
                    {selectedDocument.verificationDate && (
                      <p><strong>🔍 Verification Date:</strong> {selectedDocument.verificationDate}</p>
                    )}
                    {selectedDocument.verifiedBy && (
                      <p><strong>👤 Verified By:</strong> {selectedDocument.verifiedBy}</p>
                    )}
                  </div>
                </div>

                {selectedDocument.verificationComment && (
                  <div>
                    <h4 style={{ color: '#333', marginBottom: '1rem' }}>💬 Verification Comments</h4>
                    <div style={{
                      padding: '1rem',
                      background: '#f8f9fa',
                      borderRadius: '8px',
                      border: '1px solid #e9ecef',
                      color: '#666'
                    }}>
                      {selectedDocument.verificationComment}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>👁️ Document Preview</h4>
                {renderDocumentContent(selectedDocument)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;