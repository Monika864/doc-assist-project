import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [globalDocuments, setGlobalDocuments] = useState([]);

  // This effect runs on load and listens for user changes (login/logout/admin actions)
  useEffect(() => {
    const handleUserChange = () => {
      const email = localStorage.getItem('currentUserEmail') || localStorage.getItem('userEmail');
      const type = localStorage.getItem('userType');
      
      setCurrentUser(email);
      setUserType(type);

      if (type === 'admin') {
        // Admin loads all documents from the central global storage
        const allDocs = JSON.parse(localStorage.getItem('global_documents') || '[]');
        setGlobalDocuments(allDocs);
        setDocuments([]); // Admin does not have personal documents
      } else if (email) {
        // A regular user loads only their own documents
        const userDocs = JSON.parse(localStorage.getItem(`${email}_documents`) || '[]');
        setDocuments(userDocs);
        setGlobalDocuments([]); // Users do not see global documents
      } else {
        // Logged-out state
        setDocuments([]);
        setGlobalDocuments([]);
      }
    };

    // Run once on initial load
    handleUserChange();

    // Listen for the 'userChanged' event to reload data
    window.addEventListener('userChanged', handleUserChange);
    return () => window.removeEventListener('userChanged', handleUserChange);
  }, []);

  // Function for a user to add a new document
  const addDocument = useCallback((document) => {
    if (!currentUser || userType === 'admin') {
      console.error('No valid user logged in to add a document.');
      return;
    }

    const newDocument = {
      ...document,
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Pending Verification',
      userEmail: currentUser,
      userName: `${localStorage.getItem('userFirstName') || 'User'} ${localStorage.getItem('userLastName') || ''}`
    };

    // 1. Update the user's personal document list in their own state
    const updatedUserDocs = [...documents, newDocument];
    setDocuments(updatedUserDocs);
    localStorage.setItem(`${currentUser}_documents`, JSON.stringify(updatedUserDocs));

    // 2. Add the same document to the admin's global list
    const allDocs = JSON.parse(localStorage.getItem('global_documents') || '[]');
    const updatedGlobalDocs = [...allDocs, newDocument];
    localStorage.setItem('global_documents', JSON.stringify(updatedGlobalDocs));

  }, [currentUser, userType, documents]);

  // Function for an admin to update a document's status
  const updateDocumentStatus = useCallback((documentId, status, comment, verifiedBy) => {
    if (userType !== 'admin') return;

    const verificationDate = new Date().toISOString().split('T')[0];
    let targetUserEmail = null;

    // 1. Update the document in the admin's global list
    const updatedGlobalDocs = globalDocuments.map(doc => {
      if (doc.id === documentId) {
        targetUserEmail = doc.userEmail; // Find out who owns the document
        return { ...doc, status, verificationComment: comment, verifiedBy, verificationDate };
      }
      return doc;
    });
    setGlobalDocuments(updatedGlobalDocs);
    localStorage.setItem('global_documents', JSON.stringify(updatedGlobalDocs));

    // 2. Update the document in the specific user's storage
    if (targetUserEmail) {
      const userKey = `${targetUserEmail}_documents`;
      const userDocs = JSON.parse(localStorage.getItem(userKey) || '[]');
      const updatedUserDocs = userDocs.map(doc => {
        if (doc.id === documentId) {
          return { ...doc, status, verificationComment: comment, verifiedBy, verificationDate };
        }
        return doc;
      });
      localStorage.setItem(userKey, JSON.stringify(updatedUserDocs));

      // 3. CRITICAL FIX: Notify the user's browser tab that a change was made
      window.dispatchEvent(new Event('userChanged'));
    }
  }, [globalDocuments, userType]);

  // Function for the admin dashboard to get all documents
  const getAllDocuments = useCallback(() => {
    return userType === 'admin' ? globalDocuments : [];
  }, [globalDocuments, userType]);
  
  const getCurrentUserEmail = useCallback(() => currentUser, [currentUser]);

  // --- Dummy functions to prevent crashes in other components ---
  const dummyFunction = () => console.warn("This function is not fully implemented in the refactored context.");
  const value = {
    documents,
    addDocument,
    updateDocumentStatus,
    getAllDocuments,
    getCurrentUserEmail,
    // --- Provide dummy versions of other functions ---
    applications: [],
    notifications: [],
    feedbackList: [],
    paymentHistory: [],
    appliedBenefits: [],
    stats: {},
    deleteDocument: dummyFunction,
    addApplication: dummyFunction,
    addNotification: dummyFunction,
    addFeedback: dummyFunction,
    addPayment: dummyFunction,
    addBenefit: dummyFunction,
    clearUserData: dummyFunction,
    loadUserData: dummyFunction,
    getDocumentsByUser: () => [],
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;