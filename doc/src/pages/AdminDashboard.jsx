import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import AdminVerificationModal from '../components/AdminVerificationModal';
import AdminHeader from '../components/AdminHeader';
import AdminStats from '../components/AdminStats';
import AdminFilters from '../components/AdminFilters';
import AdminDocumentsGrid from '../components/AdminDocumentsGrid';
import { verificationRules } from '../utils/verificationRules';

const AdminDashboard = () => {
  const { getAllDocuments, updateDocumentStatus } = useAppContext();
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const navigate = useNavigate();

  // Get documents directly from the context. This ensures the UI is always up-to-date.
  const allDocuments = getAllDocuments();

  useEffect(() => {
    // On component mount, check if the user is an admin.
    const userType = localStorage.getItem('userType');
    if (userType !== 'admin') {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.setItem("auth", "false");
    localStorage.removeItem("userType");
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("currentUserEmail");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userFirstName");
    localStorage.removeItem("userLastName");
    localStorage.removeItem("authToken");
    window.dispatchEvent(new Event('userChanged'));
    window.location.href = "/login";
  };

  const closeModals = () => {
    setShowVerificationModal(false);
    setSelectedDocument(null);
  };

  const openVerificationModal = (document) => {
    setSelectedDocument(document);
    setShowVerificationModal(true);
  };

  // This function now correctly receives the comment from the modal.
  const handleVerify = (comment) => {
    if (selectedDocument) {
      console.log(`✅ Verifying document ${selectedDocument.id} with comment: ${comment}`);
      updateDocumentStatus(
        selectedDocument.id,
        'Verified',
        comment, // Use the exact comment from the modal
        'admin@example.com' // Placeholder admin email
      );
      closeModals();
    }
  };

  // This function also correctly receives the comment.
  const handleReject = (comment) => {
    if (selectedDocument) {
      console.log(`❌ Rejecting document ${selectedDocument.id} with comment: ${comment}`);
      updateDocumentStatus(
        selectedDocument.id,
        'Rejected',
        comment, // Use the exact comment from the modal
        'admin@example.com' // Placeholder admin email
      );
      closeModals();
    }
  };

  const filteredDocuments = allDocuments.filter(doc => {
    if (filterStatus === 'all') return true;
    // Ensure status is a string before calling toLowerCase
    return doc.status && doc.status.toLowerCase().includes(filterStatus.toLowerCase());
  });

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
        <AdminHeader handleLogout={handleLogout} />
        
        <AdminStats allDocuments={allDocuments} />
        <AdminFilters filterStatus={filterStatus} setFilterStatus={setFilterStatus} />
        <AdminDocumentsGrid 
          filteredDocuments={filteredDocuments}
          openVerificationModal={openVerificationModal}
        />
        
        {showVerificationModal && (
          <AdminVerificationModal
            selectedDocument={selectedDocument}
            verificationRules={verificationRules}
            onClose={closeModals}
            onVerify={handleVerify}
            onReject={handleReject}
          />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;