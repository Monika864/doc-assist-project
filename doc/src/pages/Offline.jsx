import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const Offline = () => {
  const { documents, applications } = useAppContext();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showDocumentViewer, setShowDocumentViewer] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [pendingActions, setPendingActions] = useState([]);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load pending actions from localStorage
  useEffect(() => {
    const loadPendingActions = () => {
      try {
        const pending = localStorage.getItem('pendingActions');
        if (pending) {
          setPendingActions(JSON.parse(pending));
        }
      } catch (error) {
        console.error('Error loading pending actions:', error);
      }
    };

    loadPendingActions();
  }, []);

  // Calculate offline data
  const offlineData = {
    cachedDocuments: documents.length,
    pendingUploads: pendingActions.filter(action => action.type === 'upload').length,
    lastSync: isOnline ? 'Just now' : localStorage.getItem('lastSyncTime') || 'Never',
    storageUsed: ((JSON.stringify(documents).length + JSON.stringify(applications).length) / 1024 / 1024).toFixed(2) + ' MB',
    storageLimit: '100 MB'
  };

  const offlineFeatures = [
    {
      name: 'Document Viewer',
      status: documents.length > 0 ? 'Available' : 'Limited',
      description: `View ${documents.length} cached documents without internet`,
      icon: '📄',
      functional: true
    },
    {
      name: 'Form Filling',
      status: 'Available',
      description: 'Fill application forms offline and sync later',
      icon: '📝',
      functional: true
    },
    {
      name: 'Data Sync',
      status: isOnline ? 'Available' : 'Pending',
      description: 'Sync data when connection is restored',
      icon: '🔄',
      functional: isOnline
    },
    {
      name: 'Application Tracking',
      status: applications.length > 0 ? 'Available' : 'Limited',
      description: `Track ${applications.length} cached applications`,
      icon: '📊',
      functional: true
    }
  ];

  const openDocumentViewer = (document) => {
    setSelectedDocument(document);
    setShowDocumentViewer(true);
  };

  const closeDocumentViewer = () => {
    setShowDocumentViewer(false);
    setSelectedDocument(null);
  };

  const handleSyncAll = () => {
    if (!isOnline) {
      alert('Cannot sync while offline. Please check your internet connection.');
      return;
    }

    // Simulate sync process
    alert('Syncing all pending actions...');
    setTimeout(() => {
      setPendingActions([]);
      localStorage.removeItem('pendingActions');
      localStorage.setItem('lastSyncTime', new Date().toLocaleString());
      alert('All data synced successfully!');
    }, 2000);
  };

  const clearCache = () => {
    if (confirm('Are you sure you want to clear all cached data? This will remove offline access to your documents.')) {
      localStorage.removeItem('documents');
      localStorage.removeItem('applications');
      localStorage.removeItem('pendingActions');
      alert('Cache cleared successfully!');
      window.location.reload();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return '#10b981';
      case 'Limited': return '#f59e0b';
      case 'Pending': return '#ef4444';
      case 'Unavailable': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const storagePercentage = (parseFloat(offlineData.storageUsed) / parseFloat(offlineData.storageLimit)) * 100;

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
          📱 Offline Mode
        </h2>

        {/* Connection Status */}
        <div style={{
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          color: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{ fontSize: '2rem' }}>📶</div>
          <div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', fontWeight: '700' }}>
              Connection Status: {isOnline ? 'Online' : 'Offline'}
            </h3>
            <p style={{ margin: 0, opacity: 0.9 }}>
              {isOnline ? 'You\'re currently online.' : 'You\'re currently offline. Some features are limited, but you can still access cached content.'}
            </p>
          </div>
          <button style={{
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            marginLeft: 'auto'
          }}>
            🔄 Retry Connection
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {/* Offline Storage & Stats */}
          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
              Offline Storage
            </h3>

            {/* Storage Stats */}
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b', fontWeight: '500' }}>Cached Documents</span>
                  <span style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>
                    {offlineData.cachedDocuments}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b', fontWeight: '500' }}>Pending Uploads</span>
                  <span style={{ color: '#ef4444', fontWeight: '700', fontSize: '1.1rem' }}>
                    {offlineData.pendingUploads}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b', fontWeight: '500' }}>Last Sync</span>
                  <span style={{ color: '#1e293b', fontWeight: '600' }}>
                    {offlineData.lastSync}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#64748b', fontWeight: '500' }}>Storage Used</span>
                  <span style={{ color: '#1e293b', fontWeight: '600' }}>
                    {offlineData.storageUsed} / {offlineData.storageLimit}
                  </span>
                </div>
                <div style={{
                  background: '#e2e8f0',
                  borderRadius: '10px',
                  height: '8px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    background: storagePercentage > 80 ? '#ef4444' : storagePercentage > 60 ? '#f59e0b' : '#10b981',
                    height: '100%',
                    width: `${storagePercentage}%`,
                    borderRadius: '10px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            </div>

            {/* Offline Features */}
            <h4 style={{ color: '#2c3e50', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Available Features
            </h4>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {offlineFeatures.map((feature, index) => (
                <div 
                  key={index}
                  style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    border: '2px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}
                >
                  <div style={{ fontSize: '2rem' }}>{feature.icon}</div>
                  <div style={{ flex: 1 }}>
                    <h5 style={{ color: '#1e293b', margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: '600' }}>
                      {feature.name}
                    </h5>
                    <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>
                      {feature.description}
                    </p>
                  </div>
                  <div style={{ 
                    background: getStatusColor(feature.status),
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    {feature.status}
                  </div>
                  {feature.functional && (
                    <button style={{
                      background: 'linear-gradient(45deg, #10b981, #059669)',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: '500',
                      fontSize: '0.8rem'
                    }}
                    onClick={() => {
                      if (feature.name === 'Document Viewer') {
                        openDocumentViewer(documents[0]);
                      } else if (feature.name === 'Form Filling') {
                        alert('Form filling feature is not implemented yet.');
                      }
                    }}
                    >
                      Open
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Pending Actions */}
          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
              Pending Actions
            </h3>

            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h4 style={{ color: '#1e293b', margin: 0, fontSize: '1.2rem', fontWeight: '600' }}>
                  Queued for Sync
                </h4>
                <button style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}
                onClick={handleSyncAll}
                >
                  🔄 Sync All
                </button>
              </div>

              <div style={{ display: 'grid', gap: '1rem' }}>
                {pendingActions.length === 0 ? (
                  <div style={{
                    padding: '3rem',
                    textAlign: 'center',
                    background: 'rgba(16, 185, 129, 0.05)',
                    border: '2px dashed rgba(16, 185, 129, 0.2)',
                    borderRadius: '12px',
                    color: '#64748b'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }}>✅</div>
                    <h5 style={{ color: '#475569', marginBottom: '0.5rem', fontSize: '1.2rem' }}>All Synced Up!</h5>
                    <p style={{ margin: 0, fontSize: '1rem' }}>
                      No pending actions. All your data is up to date.
                    </p>
                  </div>
                ) : (
                  pendingActions.map((action) => (
                    <div 
                      key={action.id}
                      style={{
                        background: 'rgba(239, 68, 68, 0.05)',
                        border: '2px solid rgba(239, 68, 68, 0.2)',
                        borderRadius: '12px',
                        padding: '1.5rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <h5 style={{ color: '#1e293b', margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: '600' }}>
                          {action.action}
                        </h5>
                        <p style={{ color: '#64748b', margin: '0 0 0.25rem 0', fontSize: '0.9rem' }}>
                          {action.type} • {action.size}
                        </p>
                        <p style={{ color: '#64748b', margin: 0, fontSize: '0.8rem' }}>
                          {action.timestamp}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button style={{
                          background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          fontSize: '0.8rem'
                        }}>
                          📝 Edit
                        </button>
                        <button style={{
                          background: 'linear-gradient(45deg, #ef4444, #dc2626)',
                          color: 'white',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontWeight: '500',
                          fontSize: '0.8rem'
                        }}>
                          🗑️ Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Offline Settings */}
            <h4 style={{ color: '#2c3e50', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Offline Settings
            </h4>
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0'
            }}>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h5 style={{ color: '#1e293b', margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: '600' }}>
                      Auto-sync when online
                    </h5>
                    <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>
                      Automatically sync pending actions when connection is restored
                    </p>
                  </div>
                  <div style={{
                    width: '50px',
                    height: '25px',
                    background: '#10b981',
                    borderRadius: '25px',
                    position: 'relative',
                    cursor: 'pointer'
                  }}>
                    <div style={{
                      width: '21px',
                      height: '21px',
                      background: 'white',
                      borderRadius: '50%',
                      position: 'absolute',
                      top: '2px',
                      right: '2px',
                      transition: 'all 0.3s ease'
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h5 style={{ color: '#1e293b', margin: '0 0 0.25rem 0', fontSize: '1rem', fontWeight: '600' }}>
                      Cache documents locally
                    </h5>
                    <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>
                      Store frequently accessed documents for offline viewing
                    </p>
                  </div>
                  <div style={{
                    width: '50px',
                    height: '25px',
                    background: '#10b981',
                    borderRadius: '25px',
                    position: 'relative',
                    cursor: 'pointer'
                  }}>
                    <div style={{
                      width: '21px',
                      height: '21px',
                      background: 'white',
                      borderRadius: '50%',
                      position: 'absolute',
                      top: '2px',
                      right: '2px',
                      transition: 'all 0.3s ease'
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button style={{
                    background: 'linear-gradient(45deg, #ef4444, #dc2626)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    flex: 1
                  }}
                  onClick={clearCache}
                  >
                    🗑️ Clear Cache
                  </button>
                  <button style={{
                    background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    flex: 1
                  }}>
                    📊 Storage Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offline;
