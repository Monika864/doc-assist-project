import React, { useState, useEffect } from 'react';

const AdminVerificationModal = ({ 
  selectedDocument, 
  verificationRules, 
  onClose, 
  onVerify, 
  onReject 
}) => {
  const [checklist, setChecklist] = useState({});
  const [comment, setComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedDocument && verificationRules[selectedDocument.type]) {
      const rules = verificationRules[selectedDocument.type].checklist || [];
      const initialChecklist = {};
      rules.forEach((rule, index) => {
        initialChecklist[index] = false;
      });
      setChecklist(initialChecklist);
    }
  }, [selectedDocument, verificationRules]);

  const handleChecklistChange = (index, checked) => {
    setChecklist(prev => ({
      ...prev,
      [index]: checked
    }));
  };

  const isChecklistComplete = () => {
    return Object.values(checklist).every(checked => checked);
  };

  const handleVerify = async () => {
    if (!isChecklistComplete()) {
      alert('Please complete all checklist items before verifying.');
      return;
    }
    if (!comment.trim()) {
      alert('Please add a comment for verification.');
      return;
    }
    
    setIsLoading(true);
    try {
      await onVerify(selectedDocument.id, comment);
      onClose();
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = async () => {
    if (!comment.trim()) {
      alert('Please add a comment explaining the rejection reason.');
      return;
    }
    
    setIsLoading(true);
    try {
      await onReject(selectedDocument.id, comment);
      onClose();
    } catch (error) {
      console.error('Rejection failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!selectedDocument) return null;

  const rules = verificationRules[selectedDocument.type] || {};
  const checklistItems = rules.checklist || [];
  const rejectionCriteria = rules.rejectionCriteria || [];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        width: '95%',
        maxWidth: '1400px',
        height: '90%',
        display: 'flex',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}>
        {/* Left Panel - Document Viewer */}
        <div style={{
          flex: '1',
          borderRight: '1px solid #e5e7eb',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            padding: '1rem',
            borderBottom: '1px solid #e5e7eb',
            background: '#f9fafb'
          }}>
            <h3 style={{ margin: 0, color: '#1f2937', fontSize: '1.1rem' }}>
              📄 {selectedDocument.name}
            </h3>
            <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' }}>
              Type: {selectedDocument.type} • Size: {selectedDocument.size}
            </p>
          </div>
          
          <div style={{ flex: 1, overflow: 'auto' }}>
            <div style={{ padding: '1rem', background: '#f9fafb', minHeight: '500px' }}>
              {selectedDocument.fileContent ? (
                selectedDocument.fileType?.includes('pdf') ? (
                  <iframe 
                    src={selectedDocument.fileContent} 
                    width="100%" 
                    height="500px"
                    style={{ border: 'none', borderRadius: '8px' }}
                    title="Document Preview"
                  />
                ) : selectedDocument.fileType?.includes('image') ? (
                  <div style={{ textAlign: 'center' }}>
                    <img 
                      src={selectedDocument.fileContent} 
                      alt="Document"
                      style={{ 
                        maxWidth: '100%', 
                        maxHeight: '500px', 
                        objectFit: 'contain',
                        border: '1px solid #d1d5db',
                        borderRadius: '8px'
                      }}
                    />
                  </div>
                ) : (
                  <div style={{ 
                    padding: '3rem', 
                    textAlign: 'center', 
                    color: '#6b7280' 
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
                    <p>Document type not supported for preview</p>
                    <p style={{ fontSize: '0.9rem' }}>File type: {selectedDocument.fileType}</p>
                    <button
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = selectedDocument.fileContent;
                        link.download = selectedDocument.name;
                        link.click();
                      }}
                      style={{
                        background: '#6366f1',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        marginTop: '1rem'
                      }}
                    >
                      📥 Download to View
                    </button>
                  </div>
                )
              ) : (
                <div style={{ 
                  padding: '3rem', 
                  textAlign: 'center', 
                  color: '#6b7280' 
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
                  <p>Document content not available</p>
                  <p style={{ fontSize: '0.9rem' }}>
                    The document may not have been uploaded properly or the file content is missing.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Verification Panel */}
        <div style={{
          width: '400px',
          display: 'flex',
          flexDirection: 'column',
          background: '#fafafa'
        }}>
          <div style={{
            padding: '1rem',
            borderBottom: '1px solid #e5e7eb',
            background: '#dc2626',
            color: 'white'
          }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
              🔍 Document Verification
            </h3>
          </div>

          <div style={{ flex: 1, overflow: 'auto', padding: '1rem' }}>
            {/* Verification Checklist */}
            {checklistItems.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ 
                  color: '#dc2626', 
                  marginBottom: '1rem',
                  fontSize: '1rem',
                  borderBottom: '2px solid #dc2626',
                  paddingBottom: '0.5rem'
                }}>
                  ✅ Verification Checklist
                </h4>
                {checklistItems.map((item, index) => (
                  <label key={index} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '0.75rem',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '6px',
                    background: checklist[index] ? '#dcfce7' : '#f9fafb',
                    border: `1px solid ${checklist[index] ? '#16a34a' : '#e5e7eb'}`
                  }}>
                    <input
                      type="checkbox"
                      checked={checklist[index] || false}
                      onChange={(e) => handleChecklistChange(index, e.target.checked)}
                      style={{
                        marginRight: '0.75rem',
                        marginTop: '0.25rem',
                        transform: 'scale(1.2)'
                      }}
                    />
                    <span style={{ 
                      fontSize: '0.9rem',
                      color: checklist[index] ? '#16a34a' : '#374151',
                      fontWeight: checklist[index] ? '600' : 'normal'
                    }}>
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {/* Rejection Criteria */}
            {rejectionCriteria.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ 
                  color: '#dc2626', 
                  marginBottom: '1rem',
                  fontSize: '1rem',
                  borderBottom: '2px solid #dc2626',
                  paddingBottom: '0.5rem'
                }}>
                  ❌ Common Rejection Reasons
                </h4>
                <div style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: '8px',
                  padding: '1rem'
                }}>
                  {rejectionCriteria.map((criteria, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      marginBottom: '0.5rem',
                      fontSize: '0.85rem',
                      color: '#7f1d1d'
                    }}>
                      <span style={{ marginRight: '0.5rem', color: '#dc2626' }}>•</span>
                      <span>{criteria}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comments Section */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ 
                color: '#dc2626', 
                marginBottom: '1rem',
                fontSize: '1rem',
                borderBottom: '2px solid #dc2626',
                paddingBottom: '0.5rem'
              }}>
                💬 Verification Comments
              </h4>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add your verification comments here..."
                style={{
                  width: '100%',
                  minHeight: '100px',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            padding: '1rem',
            borderTop: '1px solid #e5e7eb',
            background: 'white',
            display: 'flex',
            gap: '0.75rem'
          }}>
            <button
              onClick={onClose}
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                background: 'white',
                color: '#374151',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleReject}
              disabled={isLoading || !comment.trim()}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                borderRadius: '8px',
                background: isLoading || !comment.trim() ? '#9ca3af' : '#dc2626',
                color: 'white',
                cursor: isLoading || !comment.trim() ? 'not-allowed' : 'pointer',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}
            >
              {isLoading ? 'Processing...' : '❌ Reject'}
            </button>
            <button
              onClick={handleVerify}
              disabled={isLoading || !isChecklistComplete() || !comment.trim()}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                borderRadius: '8px',
                background: isLoading || !isChecklistComplete() || !comment.trim() ? '#9ca3af' : '#16a34a',
                color: 'white',
                cursor: isLoading || !isChecklistComplete() || !comment.trim() ? 'not-allowed' : 'pointer',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}
            >
              {isLoading ? 'Processing...' : '✅ Verify'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVerificationModal;