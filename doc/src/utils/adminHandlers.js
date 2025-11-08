export const createVerificationHandlers = (
  updateDocumentStatus,
  deleteDocument,
  selectedDocument,
  closeModals,
  setAllDocuments
) => {
  const handleVerify = async (comment) => {
    if (selectedDocument) {
      try {
        console.log('✅ Verifying document:', selectedDocument.id);
        
        // Update document status first
        updateDocumentStatus(
          selectedDocument.id,
          'Verified',
          comment,
          '231fa04827@gmail.com'
        );
        
        // Wait a moment for status update to complete
        setTimeout(() => {
          // Delete document after verification
          deleteDocument(selectedDocument.id);
          console.log('🗑️ Document deleted after verification:', selectedDocument.id);
        }, 1000);
        
        // Update local state immediately
        if (setAllDocuments) {
          setAllDocuments(prev => prev.filter(doc => doc.id !== selectedDocument.id));
        }
        
        closeModals();
        console.log('✅ Document verified and deleted successfully');
      } catch (error) {
        console.error('❌ Error verifying document:', error);
      }
    }
  };

  const handleReject = async (comment) => {
    if (selectedDocument) {
      try {
        console.log('❌ Rejecting document:', selectedDocument.id);
        
        // Update document status first
        updateDocumentStatus(
          selectedDocument.id,
          'Rejected',
          comment,
          '231fa04827@gmail.com'
        );
        
        // Wait a moment for status update to complete
        setTimeout(() => {
          // Delete document after rejection
          deleteDocument(selectedDocument.id);
          console.log('🗑️ Document deleted after rejection:', selectedDocument.id);
        }, 1000);
        
        // Update local state immediately
        if (setAllDocuments) {
          setAllDocuments(prev => prev.filter(doc => doc.id !== selectedDocument.id));
        }
        
        closeModals();
        console.log('❌ Document rejected and deleted successfully');
      } catch (error) {
        console.error('❌ Error rejecting document:', error);
      }
    }
  };

  return { handleVerify, handleReject };
};
