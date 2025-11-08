import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const Documents = () => {
  const { addDocument, getCurrentUserEmail } = useAppContext();
  const [userDocuments, setUserDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [uploadData, setUploadData] = useState({
    type: '',
    file: null,
    fileName: '',
    fileContent: ''
  });

  // Load user documents and check for updates every 3 seconds
  useEffect(() => {
    const loadUserDocuments = () => {
      try {
        const currentUser = getCurrentUserEmail();
        if (!currentUser || currentUser === 'guest') return;

        const userKey = `${currentUser}_documents`;
        const userDocs = JSON.parse(localStorage.getItem(userKey) || '[]');
        
        if (JSON.stringify(userDocs) !== JSON.stringify(userDocuments)) {
          console.log('📋 User documents updated:', userDocs.length);
          setUserDocuments(userDocs);
        }
      } catch (error) {
        console.error('❌ Error loading user documents:', error);
      }
    };

    loadUserDocuments();
    const interval = setInterval(loadUserDocuments, 3000);
    return () => clearInterval(interval);
  }, [getCurrentUserEmail]);

  const documentTypes = [
    'Aadhaar Card', 'PAN Card', 'Passport', 'Driving License', 'Voter ID',
    'Birth Certificate', 'Educational Certificate', 'Income Certificate', 'Caste Certificate', 'Other'
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadData({
          ...uploadData,
          file: file,
          fileName: file.name,
          fileContent: event.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = () => {
    if (!uploadData.type || !uploadData.file) {
      alert('Please select document type and file');
      return;
    }

    addDocument({
      type: uploadData.type,
      fileName: uploadData.fileName,
      fileContent: uploadData.fileContent
    });
    
    setUploadData({ type: '', file: null, fileName: '', fileContent: '' });
    setShowUploadModal(false);
    alert('Document uploaded successfully!');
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
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          borderRadius: '15px',
          color: 'white'
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2rem' }}>📄 My Documents</h1>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>
              Manage and track your document verification status
            </p>
            <span style={{
              fontSize: '0.8rem',
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '0.25rem 0.75rem',
              borderRadius: '12px',
              marginTop: '0.5rem',
              display: 'inline-block'
            }}>
              🔄 Auto-updates every 3 seconds
            </span>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              padding: '1rem 2rem',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            📤 Upload Document
          </button>
        </div>

        {/* Documents Grid */}
        {userDocuments.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            background: 'white',
            borderRadius: '15px'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📄</div>
            <h3>No Documents Uploaded</h3>
            <p>Start by uploading your first document for verification</p>
            <button
              onClick={() => setShowUploadModal(true)}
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
              📤 Upload Your First Document
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '1.5rem'
          }}>
            {userDocuments.map((document) => (
              <div
                key={document.id}
                style={{
                  background: 'white',
                  border: '2px solid #e9ecef',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease'
                }}
                onClick={() => {
                  setSelectedDocument(document);
                  setShowDocumentModal(true);
                }}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-4px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '1rem'
                }}>
                  <h3 style={{ margin: 0, color: '#333', fontSize: '1.2rem' }}>
                    {getStatusIcon(document.status)} {document.type}
                  </h3>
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
                  <p style={{ margin: '0.5rem 0' }}>
                    📄 <strong>File:</strong> {document.fileName || 'N/A'}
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
                    <div style={{
                      marginTop: '1rem',
                      padding: '0.75rem',
                      background: '#f8f9fa',
                      borderRadius: '8px',
                      border: '1px solid #e9ecef'
                    }}>
                      <strong>💬 Admin Comment:</strong>
                      <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem' }}>
                        {document.verificationComment}
                      </p>
                    </div>
                  )}
                </div>

                <div style={{
                  marginTop: '1rem',
                  padding: '0.5rem',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  color: '#666'
                }}>
                  👆 Click to view full details
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Modal */}
        {showUploadModal && (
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
            zIndex: 1000
          }}>
            <div style={{
              background: 'white',
              borderRadius: '15px',
              padding: '2rem',
              width: '90%',
              maxWidth: '500px',
              position: 'relative'
            }}>
              <button
                onClick={() => setShowUploadModal(false)}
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
                  fontSize: '1.2rem'
                }}
              >
                ✕
              </button>

              <h2 style={{ margin: '0 0 2rem 0', color: '#333' }}>📤 Upload Document</h2>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#333' }}>
                  Document Type:
                </label>
                <select
                  value={uploadData.type}
                  onChange={(e) => setUploadData({ ...uploadData, type: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                >
                  <option value="">Select Document Type</option>
                  {documentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#333' }}>
                  Select File:
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png,.gif,.bmp,.webp"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
                {uploadData.fileName && (
                  <p style={{ marginTop: '0.5rem', color: '#666', fontSize: '0.9rem' }}>
                    Selected: {uploadData.fileName}
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => setShowUploadModal(false)}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold'
                  }}
                >
                  📤 Upload
                </button>
              </div>
            </div>
          </div>
        )}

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
              position: 'relative'
            }}>
              <button
                onClick={() => setShowDocumentModal(false)}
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
                  fontSize: '1.2rem'
                }}
              >
                ✕
              </button>

              <h2 style={{ margin: '0 0 1.5rem 0', color: '#333' }}>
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

              <div style={{ color: '#666', marginBottom: '2rem' }}>
                <p><strong>📅 Upload Date:</strong> {selectedDocument.uploadDate}</p>
                <p><strong>📄 File Name:</strong> {selectedDocument.fileName || 'N/A'}</p>
                {selectedDocument.verificationDate && (
                  <p><strong>🔍 Verification Date:</strong> {selectedDocument.verificationDate}</p>
                )}
                {selectedDocument.verifiedBy && (
                  <p><strong>👤 Verified By:</strong> {selectedDocument.verifiedBy}</p>
                )}
                {selectedDocument.verificationComment && (
                  <div style={{
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    marginTop: '1rem',
                    border: '1px solid #e9ecef'
                  }}>
                    <strong>💬 Admin Comment:</strong>
                    <p style={{ margin: '0.5rem 0 0 0', color: '#555' }}>
                      {selectedDocument.verificationComment}
                    </p>
                  </div>
                )}
              </div>

              {selectedDocument.fileContent && (
                <div>
                  <h4 style={{ color: '#333', marginBottom: '1rem' }}>👁️ Document Preview</h4>
                  <div style={{
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    padding: '1rem',
                    background: '#f8f9fa'
                  }}>
                    {selectedDocument.fileName?.toLowerCase().endsWith('.pdf') ? (
                      <iframe
                        src={selectedDocument.fileContent}
                        style={{
                          width: '100%',
                          height: '500px',
                          border: 'none',
                          borderRadius: '8px'
                        }}
                        title="Document Preview"
                      />
                    ) : ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].some(ext => 
                        selectedDocument.fileName?.toLowerCase().endsWith(ext)
                      ) ? (
                      <img
                        src={selectedDocument.fileContent}
                        alt="Document"
                        style={{
                          maxWidth: '100%',
                          height: 'auto',
                          borderRadius: '8px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }}
                      />
                    ) : (
                      <div style={{
                        textAlign: 'center',
                        padding: '2rem',
                        color: '#666'
                      }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                        <p>Preview not available for this file type</p>
                        <p style={{ fontSize: '0.9rem', color: '#999' }}>
                          File: {selectedDocument.fileName}
                        </p>
                        <button
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = selectedDocument.fileContent;
                            link.download = selectedDocument.fileName || 'document';
                            link.click();
                          }}
                          style={{
                            background: '#007bff',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem 1.5rem',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            marginTop: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            margin: '1rem auto 0'
                          }}
                        >
                          📥 Download Document
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {!selectedDocument.fileContent && (
                <div style={{
                  textAlign: 'center',
                  padding: '2rem',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  border: '2px dashed #dee2e6',
                  color: '#666'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                  <h4>Document Content Not Available</h4>
                  <p>The document content could not be loaded for preview.</p>
                  <p style={{ fontSize: '0.9rem', color: '#999' }}>
                    File: {selectedDocument.fileName || 'Unknown'}
                  </p>
                </div>
              )}

              <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#e3f2fd',
                borderRadius: '8px',
                border: '1px solid #bbdefb'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#1565c0',
                  fontSize: '0.9rem'
                }}>
                  <span>ℹ️</span>
                  <strong>Document Status Information:</strong>
                </div>
                <ul style={{
                  margin: '0.5rem 0 0 1.5rem',
                  color: '#1976d2',
                  fontSize: '0.85rem',
                  lineHeight: '1.4'
                }}>
                  <li>⏳ <strong>Pending Verification:</strong> Document is waiting for admin review</li>
                  <li>✅ <strong>Verified:</strong> Document has been approved by admin</li>
                  <li>❌ <strong>Rejected:</strong> Document was rejected - check admin comments</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;