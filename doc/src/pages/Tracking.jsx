import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const Tracking = () => {
  const { applications, documents } = useAppContext();
  const [selectedApp, setSelectedApp] = useState(null);

  // Refresh data every 3 seconds to show admin updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Force re-render to show latest verification status
      window.dispatchEvent(new Event('storage'));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return '#10b981';
      case 'Under Review': return '#f59e0b';
      case 'Document Issues': return '#ef4444';
      case 'Pending Documents': return '#ef4444';
      case 'Rejected': return '#dc2626';
      case 'Submitted': return '#3b82f6';
      case 'In Progress': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved': return '✅';
      case 'Under Review': return '🔍';
      case 'Document Issues': return '⚠️';
      case 'Pending Documents': return '📋';
      case 'Rejected': return '❌';
      case 'Submitted': return '📤';
      case 'In Progress': return '⏳';
      default: return '📄';
    }
  };

  // Create processing stages based on document verification status
  const getProcessingStages = (app) => {
    const verifiedDocs = documents.filter(doc => doc.status === 'Verified').length;
    const totalDocs = documents.length;
    const rejectedDocs = documents.filter(doc => doc.status === 'Rejected').length;

    return [
      {
        name: 'Application Submitted',
        completed: true,
        date: app.submissionDate || app.date
      },
      {
        name: 'Document Verification',
        completed: totalDocs > 0 && rejectedDocs === 0 && verifiedDocs === totalDocs,
        date: totalDocs > 0 && verifiedDocs === totalDocs ? 'Recently' : null,
        details: `${verifiedDocs}/${totalDocs} documents verified`
      },
      {
        name: 'Application Review',
        completed: app.status === 'Under Review' || app.status === 'Approved',
        date: app.status === 'Under Review' ? 'In Progress' : null
      },
      {
        name: 'Final Approval',
        completed: app.status === 'Approved',
        date: app.status === 'Approved' ? app.lastUpdated || 'Recently' : null
      }
    ];
  };

  return (
    <div style={{ 
      padding: '2rem', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      animation: 'fadeIn 0.5s ease-in'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <h2 style={{ 
          color: '#2c3e50', 
          marginBottom: '2rem',
          fontSize: '2rem',
          fontWeight: '700'
        }}>
          📊 Application Tracking
        </h2>

        {!selectedApp ? (
          <div>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {applications.length === 0 ? (
                <div style={{
                  padding: '4rem',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  borderRadius: '16px',
                  border: '2px dashed #cbd5e1',
                  color: '#64748b'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1.5rem', opacity: 0.5 }}>📊</div>
                  <h3 style={{ color: '#475569', marginBottom: '1rem', fontSize: '1.5rem' }}>No Applications to Track</h3>
                  <p style={{ margin: 0, fontSize: '1.1rem' }}>
                    Your submitted applications will appear here for tracking
                  </p>
                </div>
              ) : (
                applications.map((app) => (
                  <div 
                    key={app.id}
                    style={{
                      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                      borderRadius: '16px',
                      padding: '2rem',
                      border: '2px solid #e2e8f0',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                    }}
                    onClick={() => setSelectedApp(app)}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                      <div>
                        <h3 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.25rem', fontWeight: '600' }}>
                          {app.type || app.name}
                        </h3>
                        <p style={{ color: '#64748b', margin: '0', fontSize: '0.9rem' }}>
                          Application ID: {app.id}
                        </p>
                        <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.8rem' }}>
                          Documents: {documents.filter(doc => doc.status === 'Verified').length}/{documents.length} verified
                        </p>
                      </div>
                      <div style={{ 
                        background: getStatusColor(app.status),
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        {getStatusIcon(app.status)} {app.status}
                      </div>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Progress</span>
                        <span style={{ color: '#1e293b', fontWeight: '600', fontSize: '0.9rem' }}>{app.progress || 25}%</span>
                      </div>
                      <div style={{
                        background: '#e2e8f0',
                        borderRadius: '10px',
                        height: '8px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          background: `linear-gradient(90deg, ${getStatusColor(app.status)}, ${getStatusColor(app.status)}dd)`,
                          height: '100%',
                          width: `${app.progress || 25}%`,
                          borderRadius: '10px',
                          transition: 'width 0.3s ease'
                        }} />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', fontSize: '0.85rem' }}>
                      <div>
                        <span style={{ color: '#64748b' }}>Submitted:</span>
                        <div style={{ color: '#1e293b', fontWeight: '500' }}>{app.submissionDate || app.date}</div>
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>Last Update:</span>
                        <div style={{ color: '#1e293b', fontWeight: '500' }}>{app.lastUpdated || 'Recently'}</div>
                      </div>
                      <div>
                        <span style={{ color: '#64748b' }}>Status:</span>
                        <div style={{ color: getStatusColor(app.status), fontWeight: '500' }}>{app.status}</div>
                      </div>
                    </div>

                    {/* Document Status Summary */}
                    {documents.length > 0 && (
                      <div style={{ 
                        marginTop: '1rem', 
                        padding: '0.75rem', 
                        background: 'rgba(59, 130, 246, 0.1)', 
                        borderRadius: '8px',
                        fontSize: '0.85rem'
                      }}>
                        <div style={{ color: '#1e293b', fontWeight: '600', marginBottom: '0.5rem' }}>
                          📄 Document Status Summary:
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                          <span style={{ color: '#059669' }}>
                            ✅ {documents.filter(doc => doc.status === 'Verified').length} Verified
                          </span>
                          <span style={{ color: '#ea580c' }}>
                            ⏳ {documents.filter(doc => doc.status === 'Pending Verification').length} Pending
                          </span>
                          <span style={{ color: '#dc2626' }}>
                            ❌ {documents.filter(doc => doc.status === 'Rejected').length} Rejected
                          </span>
                        </div>
                      </div>
                    )}

                    <div style={{ 
                      marginTop: '1rem', 
                      padding: '0.75rem', 
                      background: 'rgba(99, 102, 241, 0.1)', 
                      borderRadius: '8px',
                      color: '#6366f1',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}>
                      👆 Click to view detailed progress
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setSelectedApp(null)}
              style={{
                background: 'linear-gradient(45deg, #6b7280, #4b5563)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              ← Back to All Applications
            </button>

            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: '700' }}>
                    {selectedApp.type}
                  </h3>
                  <p style={{ color: '#64748b', margin: '0', fontSize: '1rem' }}>
                    Application ID: {selectedApp.id}
                  </p>
                </div>
                <div style={{ 
                  background: getStatusColor(selectedApp.status),
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  {getStatusIcon(selectedApp.status)} {selectedApp.status}
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
                  Application Progress
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ color: '#64748b', fontSize: '1rem' }}>Overall Progress</span>
                  <span style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedApp.progress}%</span>
                </div>
                <div style={{
                  background: '#e2e8f0',
                  borderRadius: '15px',
                  height: '12px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    background: `linear-gradient(90deg, ${getStatusColor(selectedApp.status)}, ${getStatusColor(selectedApp.status)}dd)`,
                    height: '100%',
                    width: `${selectedApp.progress}%`,
                    borderRadius: '15px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
                  Processing Stages
                </h4>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {getProcessingStages(selectedApp).map((stage, index) => (
                    <div 
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem',
                        background: stage.completed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(156, 163, 175, 0.1)',
                        borderRadius: '12px',
                        border: `2px solid ${stage.completed ? '#10b981' : '#9ca3af'}`
                      }}
                    >
                      <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: stage.completed ? '#10b981' : '#9ca3af',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: '600'
                      }}>
                        {stage.completed ? '✓' : index + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          color: '#1e293b', 
                          fontWeight: '600',
                          marginBottom: '0.25rem'
                        }}>
                          {stage.name}
                        </div>
                        <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                          {stage.completed ? `Completed on ${stage.date}` : stage.details || 'Pending'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{ 
                  background: 'rgba(99, 102, 241, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#6366f1', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Submitted Date</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedApp.submittedDate}</div>
                </div>
                <div style={{ 
                  background: 'rgba(245, 158, 11, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#f59e0b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Last Update</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedApp.lastUpdate}</div>
                </div>
                <div style={{ 
                  background: 'rgba(16, 185, 129, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: '#10b981', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Est. Completion</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedApp.estimatedCompletion}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button style={{
                  background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  📄 Download Status Report
                </button>
                <button style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  📞 Contact Support
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tracking;
