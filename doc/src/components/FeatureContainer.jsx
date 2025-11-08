import React, { useState } from 'react';
import '../styles/FeatureContainer.css';

const FeatureContainer = ({ feature, onClose }) => {
  const [activeView, setActiveView] = useState('main');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [applications, setApplications] = useState([
    { id: 'APP001', scheme: 'Scholarship Scheme', status: 'Under Review', date: '2024-01-15', progress: 60 },
    { id: 'APP002', scheme: 'Housing Scheme', status: 'Approved', date: '2024-01-10', progress: 100 },
    { id: 'APP003', scheme: 'Employment Scheme', status: 'Documents Required', date: '2024-01-20', progress: 30 }
  ]);
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Aadhaar Card', type: 'Identity', status: 'Verified', uploadDate: '2024-01-01', size: '2.3 MB' },
    { id: 2, name: 'PAN Card', type: 'Identity', status: 'Verified', uploadDate: '2024-01-02', size: '1.8 MB' },
    { id: 3, name: 'Caste Certificate', type: 'Category', status: 'Pending', uploadDate: '2024-01-05', size: '3.1 MB' },
    { id: 4, name: 'Income Certificate', type: 'Financial', status: 'Verified', uploadDate: '2024-01-03', size: '2.7 MB' }
  ]);
  const [payments, setPayments] = useState([
    { id: 'PAY001', description: 'Application Fee - Scholarship', amount: 500, date: '2024-01-15', status: 'Completed' },
    { id: 'PAY002', description: 'Document Verification Fee', amount: 200, date: '2024-01-10', status: 'Completed' },
    { id: 'PAY003', description: 'Processing Fee - Housing', amount: 1000, date: '2024-01-20', status: 'Pending' }
  ]);

  const renderFeatureContent = () => {
    switch (feature) {
      case 'dashboard':
        return (
          <div className="feature-content">
            <h3>📊 Dashboard Overview</h3>
            <div className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-number">{applications.length}</div>
                <div className="stat-label">Active Applications</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{documents.filter(d => d.status === 'Verified').length}</div>
                <div className="stat-label">Verified Documents</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">₹{payments.filter(p => p.status === 'Completed').reduce((sum, p) => sum + p.amount, 0)}</div>
                <div className="stat-label">Total Payments</div>
              </div>
            </div>
            <div className="dashboard-widgets">
              <div className="widget">
                <h4>📋 Recent Applications</h4>
                {applications.slice(0, 2).map(app => (
                  <div key={app.id} className="recent-item">
                    <div className="item-info">
                      <strong>{app.scheme}</strong>
                      <span className={`status-badge ${app.status.toLowerCase().replace(' ', '-')}`}>{app.status}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: `${app.progress}%`}}></div>
                    </div>
                  </div>
                ))}
                <button className="widget-btn" onClick={() => setActiveView('applications')}>View All Applications</button>
              </div>
              <div className="widget">
                <h4>📄 Document Status</h4>
                {documents.slice(0, 3).map(doc => (
                  <div key={doc.id} className="recent-item">
                    <div className="item-info">
                      <strong>{doc.name}</strong>
                      <span className={`status-badge ${doc.status.toLowerCase()}`}>{doc.status}</span>
                    </div>
                  </div>
                ))}
                <button className="widget-btn" onClick={() => setActiveView('documents')}>Manage Documents</button>
              </div>
            </div>
          </div>
        );

      case 'documents':
        if (activeView === 'upload') {
          return (
            <div className="feature-content">
              <div className="view-header">
                <button className="back-btn" onClick={() => setActiveView('main')}>← Back</button>
                <h3>📤 Upload Document</h3>
              </div>
              <div className="upload-form">
                <div className="form-group">
                  <label>Document Type</label>
                  <select className="form-select">
                    <option>Aadhaar Card</option>
                    <option>PAN Card</option>
                    <option>Caste Certificate</option>
                    <option>Income Certificate</option>
                    <option>Birth Certificate</option>
                    <option>Educational Certificate</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Document Category</label>
                  <select className="form-select">
                    <option>Identity Proof</option>
                    <option>Address Proof</option>
                    <option>Educational</option>
                    <option>Financial</option>
                    <option>Category Certificate</option>
                  </select>
                </div>
                <div className="upload-area" onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = '.pdf,.jpg,.jpeg,.png';
                  input.onchange = (e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const newDoc = {
                        id: documents.length + 1,
                        name: file.name,
                        type: 'Identity',
                        status: 'Uploading',
                        uploadDate: new Date().toISOString().split('T')[0],
                        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
                      };
                      setDocuments([...documents, newDoc]);
                      setTimeout(() => {
                        setDocuments(prev => prev.map(doc => 
                          doc.id === newDoc.id ? {...doc, status: 'Pending'} : doc
                        ));
                      }, 2000);
                      setActiveView('main');
                    }
                  };
                  input.click();
                }}>
                  <div className="upload-icon">📁</div>
                  <p>Click to select file or drag and drop</p>
                  <small>Supported formats: PDF, JPG, PNG (Max 10MB)</small>
                </div>
              </div>
            </div>
          );
        }
        return (
          <div className="feature-content">
            <div className="view-header">
              <h3>📄 Document Management</h3>
              <button className="primary-btn" onClick={() => setActiveView('upload')}>+ Upload Document</button>
            </div>
            <div className="documents-grid">
              {documents.map(doc => (
                <div key={doc.id} className="document-card">
                  <div className="doc-icon">📄</div>
                  <div className="doc-info">
                    <h4>{doc.name}</h4>
                    <p>{doc.type} • {doc.size}</p>
                    <span className={`status-badge ${doc.status.toLowerCase()}`}>{doc.status}</span>
                  </div>
                  <div className="doc-actions">
                    <button className="action-btn-small" onClick={() => setSelectedDocument(doc)}>View</button>
                    <button className="action-btn-small">Download</button>
                    <button className="action-btn-small danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'eligibility':
        const [eligibilityResult, setEligibilityResult] = useState(null);
        const [formData, setFormData] = useState({
          scheme: 'Scholarship Scheme',
          age: '',
          income: '',
          category: 'General',
          education: 'Graduate',
          employment: 'Unemployed'
        });

        const checkEligibility = () => {
          if (!formData.age || !formData.income) {
            setEligibilityResult({ error: 'Please fill in all required fields' });
            return;
          }

          const age = parseInt(formData.age);
          const income = parseInt(formData.income);
          let result = {
            eligible: false,
            scheme: formData.scheme,
            reasons: [],
            benefits: [],
            nextSteps: []
          };

          switch (formData.scheme) {
            case 'Scholarship Scheme':
              if (age <= 25 && income <= 800000) {
                result.eligible = true;
                result.benefits = ['₹50,000 annual scholarship', 'Free textbooks', 'Laptop allowance'];
                result.nextSteps = ['Submit academic transcripts', 'Provide income certificate', 'Complete online application'];
              } else {
                result.reasons = age > 25 ? ['Age exceeds limit (25 years)'] : [];
                result.reasons = income > 800000 ? [...result.reasons, 'Income exceeds limit (₹8,00,000)'] : result.reasons;
              }
              break;
            case 'Housing Scheme':
              if (income <= 1800000 && age >= 21) {
                result.eligible = true;
                result.benefits = ['₹2,50,000 subsidy', 'Low interest rate (6.5%)', 'Tax benefits'];
                result.nextSteps = ['Property verification', 'Bank loan approval', 'Submit property documents'];
              } else {
                result.reasons = income > 1800000 ? ['Income exceeds limit (₹18,00,000)'] : [];
                result.reasons = age < 21 ? [...result.reasons, 'Minimum age requirement not met (21 years)'] : result.reasons;
              }
              break;
            case 'Employment Scheme':
              if (age >= 18 && age <= 35 && formData.employment === 'Unemployed') {
                result.eligible = true;
                result.benefits = ['Job placement assistance', 'Skill development training', '₹15,000 monthly stipend during training'];
                result.nextSteps = ['Skills assessment test', 'Interview scheduling', 'Training program enrollment'];
              } else {
                result.reasons = age < 18 || age > 35 ? ['Age not in eligible range (18-35 years)'] : [];
                result.reasons = formData.employment !== 'Unemployed' ? [...result.reasons, 'Currently employed'] : result.reasons;
              }
              break;
            case 'Health Scheme':
              result.eligible = true;
              result.benefits = ['₹5,00,000 annual coverage', 'Cashless treatment', 'Pre-existing conditions covered'];
              result.nextSteps = ['Health checkup', 'Family member enrollment', 'Choose network hospital'];
              break;
          }

          setEligibilityResult(result);
        };

        return (
          <div className="feature-content">
            <h3>✅ Eligibility Checker</h3>
            <div className="eligibility-container">
              <div className="eligibility-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Select Scheme</label>
                    <select 
                      className="form-select" 
                      value={formData.scheme}
                      onChange={(e) => setFormData({...formData, scheme: e.target.value})}
                    >
                      <option>Scholarship Scheme</option>
                      <option>Housing Scheme</option>
                      <option>Employment Scheme</option>
                      <option>Health Scheme</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Age</label>
                    <input 
                      type="number" 
                      className="form-input" 
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      placeholder="Enter your age" 
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Annual Income (₹)</label>
                    <input 
                      type="number" 
                      className="form-input" 
                      value={formData.income}
                      onChange={(e) => setFormData({...formData, income: e.target.value})}
                      placeholder="Enter annual income" 
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select 
                      className="form-select"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option>General</option>
                      <option>OBC</option>
                      <option>SC</option>
                      <option>ST</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Education Level</label>
                    <select 
                      className="form-select"
                      value={formData.education}
                      onChange={(e) => setFormData({...formData, education: e.target.value})}
                    >
                      <option>10th Pass</option>
                      <option>12th Pass</option>
                      <option>Graduate</option>
                      <option>Post Graduate</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Employment Status</label>
                    <select 
                      className="form-select"
                      value={formData.employment}
                      onChange={(e) => setFormData({...formData, employment: e.target.value})}
                    >
                      <option>Unemployed</option>
                      <option>Employed</option>
                      <option>Self-Employed</option>
                      <option>Student</option>
                    </select>
                  </div>
                </div>
                <button className="check-btn" onClick={checkEligibility}>
                  Check Eligibility
                </button>
              </div>

              {eligibilityResult && (
                <div className={`eligibility-result ${eligibilityResult.eligible ? 'eligible' : 'not-eligible'}`}>
                  {eligibilityResult.error ? (
                    <div className="error-message">
                      <h4>❌ Error</h4>
                      <p>{eligibilityResult.error}</p>
                    </div>
                  ) : (
                    <>
                      <div className="result-header">
                        <h4>{eligibilityResult.eligible ? '✅ Eligible' : '❌ Not Eligible'}</h4>
                        <p>For {eligibilityResult.scheme}</p>
                      </div>
                      
                      {eligibilityResult.eligible ? (
                        <>
                          <div className="benefits-section">
                            <h5>🎁 Benefits You'll Receive:</h5>
                            <ul>
                              {eligibilityResult.benefits.map((benefit, index) => (
                                <li key={index}>{benefit}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="next-steps-section">
                            <h5>📋 Next Steps:</h5>
                            <ol>
                              {eligibilityResult.nextSteps.map((step, index) => (
                                <li key={index}>{step}</li>
                              ))}
                            </ol>
                            <button className="apply-btn" onClick={() => setActiveView('application')}>
                              Apply Now
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="reasons-section">
                          <h5>❌ Reasons for Ineligibility:</h5>
                          <ul>
                            {eligibilityResult.reasons.map((reason, index) => (
                              <li key={index}>{reason}</li>
                            ))}
                          </ul>
                          <p>Please check other available schemes or contact support for assistance.</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 'tracking':
        return (
          <div className="feature-content">
            <h3>📈 Application Tracking</h3>
            <div className="applications-list">
              {applications.map(app => (
                <div key={app.id} className="application-item">
                  <div className="app-header">
                    <div className="app-id">#{app.id}</div>
                    <div className={`app-status ${app.status.toLowerCase().replace(' ', '-')}`}>
                      {app.status}
                    </div>
                  </div>
                  <div className="app-details">
                    <h4>{app.scheme}</h4>
                    <p>Applied on: {new Date(app.date).toLocaleDateString()}</p>
                    <div className="progress-container">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{width: `${app.progress}%`}}></div>
                      </div>
                      <span className="progress-text">{app.progress}% Complete</span>
                    </div>
                  </div>
                  <div className="app-actions">
                    <button className="action-btn-small" onClick={() => {
                      setApplications(prev => prev.map(a => 
                        a.id === app.id ? {...a, progress: Math.min(100, a.progress + 20)} : a
                      ));
                    }}>Update Status</button>
                    <button className="action-btn-small" onClick={() => {
                      const details = `Application Details:\nID: ${app.id}\nScheme: ${app.scheme}\nStatus: ${app.status}\nProgress: ${app.progress}%\nSubmitted: ${app.date}`;
                      navigator.clipboard.writeText(details);
                    }}>Copy Details</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="tracking-summary">
              <div className="summary-stats">
                <div className="stat-item">
                  <span className="stat-number">{applications.filter(a => a.status === 'Under Review').length}</span>
                  <span className="stat-label">Under Review</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{applications.filter(a => a.status === 'Approved').length}</span>
                  <span className="stat-label">Approved</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{applications.filter(a => a.status === 'Documents Required').length}</span>
                  <span className="stat-label">Action Required</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="feature-content">
            <h3>💳 Payment Management</h3>
            <div className="payment-summary">
              <div className="payment-stats">
                <div className="stat-card">
                  <div className="stat-number">₹{payments.filter(p => p.status === 'Completed').reduce((sum, p) => sum + p.amount, 0)}</div>
                  <div className="stat-label">Total Paid</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">₹{payments.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0)}</div>
                  <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{payments.length}</div>
                  <div className="stat-label">Transactions</div>
                </div>
              </div>
            </div>
            <div className="payments-list">
              <h4>Recent Transactions</h4>
              {payments.map(payment => (
                <div key={payment.id} className="payment-item">
                  <div className="payment-info">
                    <div className="payment-description">
                      <strong>{payment.description}</strong>
                      <span className="payment-id">#{payment.id}</span>
                    </div>
                    <div className="payment-date">{new Date(payment.date).toLocaleDateString()}</div>
                  </div>
                  <div className="payment-amount">
                    <span className="amount">₹{payment.amount}</span>
                    <span className={`payment-status ${payment.status.toLowerCase()}`}>
                      {payment.status}
                    </span>
                  </div>
                  <div className="payment-actions">
                    {payment.status === 'Pending' ? (
                      <button className="pay-btn" onClick={() => {
                        setPayments(prev => prev.map(p => 
                          p.id === payment.id ? {...p, status: 'Completed'} : p
                        ));
                      }}>Pay Now</button>
                    ) : (
                      <button className="receipt-btn" onClick={() => {
                        const receipt = `PAYMENT RECEIPT\n\nTransaction ID: ${payment.id}\nDescription: ${payment.description}\nAmount: ₹${payment.amount}\nDate: ${payment.date}\nStatus: ${payment.status}`;
                        navigator.clipboard.writeText(receipt);
                      }}>Receipt</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="payment-methods">
              <h4>Payment Methods</h4>
              <div className="methods-grid">
                <div className="method-card">
                  <div className="method-icon">💳</div>
                  <div className="method-info">
                    <strong>Credit/Debit Card</strong>
                    <p>Visa, MasterCard, RuPay</p>
                  </div>
                </div>
                <div className="method-card">
                  <div className="method-icon">📱</div>
                  <div className="method-info">
                    <strong>UPI</strong>
                    <p>PhonePe, GPay, Paytm</p>
                  </div>
                </div>
                <div className="method-card">
                  <div className="method-icon">🏦</div>
                  <div className="method-info">
                    <strong>Net Banking</strong>
                    <p>All major banks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'feedback':
        const [feedbackData, setFeedbackData] = useState({
          type: 'suggestion',
          category: 'general',
          subject: '',
          message: '',
          rating: 5
        });
        const [submittedFeedback, setSubmittedFeedback] = useState([
          { id: 1, type: 'complaint', subject: 'Document verification delay', status: 'Resolved', date: '2024-01-10' },
          { id: 2, type: 'suggestion', subject: 'Mobile app improvement', status: 'Under Review', date: '2024-01-15' }
        ]);

        const submitFeedback = () => {
          if (!feedbackData.subject || !feedbackData.message) return;
          
          const newFeedback = {
            id: submittedFeedback.length + 1,
            ...feedbackData,
            status: 'Submitted',
            date: new Date().toISOString().split('T')[0]
          };
          
          setSubmittedFeedback([newFeedback, ...submittedFeedback]);
          setFeedbackData({ type: 'suggestion', category: 'general', subject: '', message: '', rating: 5 });
        };

        return (
          <div className="feature-content">
            <h3>💬 Feedback System</h3>
            <div className="feedback-container">
              <div className="feedback-form">
                <h4>Submit New Feedback</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Feedback Type</label>
                    <select 
                      className="form-select"
                      value={feedbackData.type}
                      onChange={(e) => setFeedbackData({...feedbackData, type: e.target.value})}
                    >
                      <option value="suggestion">Suggestion</option>
                      <option value="complaint">Complaint</option>
                      <option value="compliment">Compliment</option>
                      <option value="bug-report">Bug Report</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select 
                      className="form-select"
                      value={feedbackData.category}
                      onChange={(e) => setFeedbackData({...feedbackData, category: e.target.value})}
                    >
                      <option value="general">General</option>
                      <option value="website">Website</option>
                      <option value="documents">Documents</option>
                      <option value="applications">Applications</option>
                      <option value="payments">Payments</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input 
                    type="text" 
                    className="form-input"
                    value={feedbackData.subject}
                    onChange={(e) => setFeedbackData({...feedbackData, subject: e.target.value})}
                    placeholder="Brief description of your feedback"
                  />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    className="form-textarea"
                    rows="4"
                    value={feedbackData.message}
                    onChange={(e) => setFeedbackData({...feedbackData, message: e.target.value})}
                    placeholder="Detailed feedback message"
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Rating (1-5 stars)</label>
                  <div className="rating-input">
                    {[1,2,3,4,5].map(star => (
                      <span 
                        key={star}
                        className={`star ${star <= feedbackData.rating ? 'active' : ''}`}
                        onClick={() => setFeedbackData({...feedbackData, rating: star})}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>
                <button className="submit-btn" onClick={submitFeedback}>
                  Submit Feedback
                </button>
              </div>

              <div className="feedback-history">
                <h4>Your Previous Feedback</h4>
                {submittedFeedback.map(feedback => (
                  <div key={feedback.id} className="feedback-item">
                    <div className="feedback-header">
                      <span className={`feedback-type ${feedback.type}`}>
                        {feedback.type.charAt(0).toUpperCase() + feedback.type.slice(1)}
                      </span>
                      <span className={`feedback-status ${feedback.status.toLowerCase().replace(' ', '-')}`}>
                        {feedback.status}
                      </span>
                    </div>
                    <h5>{feedback.subject}</h5>
                    <p className="feedback-date">Submitted on {new Date(feedback.date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'profile':
        const [profileData, setProfileData] = useState({
          name: 'John Doe',
          email: 'john.doe@email.com',
          phone: '+91 9876543210',
          address: '123 Main Street, City, State',
          aadhaar: '1234-5678-9012',
          pan: 'ABCDE1234F'
        });

        return (
          <div className="feature-content">
            <h3>👤 Profile Management</h3>
            <div className="profile-container">
              <div className="profile-header">
                <div className="profile-avatar">
                  <span>{profileData.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="profile-info">
                  <h4>{profileData.name}</h4>
                  <p>{profileData.email}</p>
                  <span className="profile-status">✅ Verified Account</span>
                </div>
              </div>
              
              <div className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      className="form-input"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" 
                      className="form-input"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Aadhaar Number</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={profileData.aadhaar}
                      onChange={(e) => setProfileData({...profileData, aadhaar: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea 
                    className="form-textarea"
                    rows="3"
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                  ></textarea>
                </div>
                <div className="form-actions">
                  <button className="save-btn" onClick={() => {
                    // Simulate save
                    setTimeout(() => {
                      const event = new CustomEvent('profileUpdated', { detail: profileData });
                      window.dispatchEvent(event);
                    }, 1000);
                  }}>Save Changes</button>
                  <button className="cancel-btn" onClick={() => setActiveView('main')}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'offline':
        const [offlineData, setOfflineData] = useState({
          documents: [
            { name: 'Aadhaar Card', size: '2.3 MB', downloaded: true },
            { name: 'PAN Card', size: '1.8 MB', downloaded: true },
            { name: 'Income Certificate', size: '2.7 MB', downloaded: false }
          ],
          forms: [
            { name: 'Scholarship Application', status: 'Draft', lastModified: '2024-01-20' },
            { name: 'Housing Scheme Form', status: 'Completed', lastModified: '2024-01-18' }
          ],
          syncStatus: 'Connected'
        });

        return (
          <div className="feature-content">
            <h3>📱 Offline Mode</h3>
            <div className="offline-status">
              <div className="status-indicator">
                <span className={`status-dot ${offlineData.syncStatus.toLowerCase()}`}></span>
                <span>Status: {offlineData.syncStatus}</span>
              </div>
            </div>
            
            <div className="offline-sections">
              <div className="offline-section">
                <h4>📄 Offline Documents</h4>
                <div className="offline-items">
                  {offlineData.documents.map((doc, index) => (
                    <div key={index} className="offline-item">
                      <div className="item-info">
                        <strong>{doc.name}</strong>
                        <span>{doc.size}</span>
                      </div>
                      <div className="item-status">
                        {doc.downloaded ? (
                          <span className="downloaded">✅ Downloaded</span>
                        ) : (
                          <button className="download-btn" onClick={() => {
                            setOfflineData(prev => ({
                              ...prev,
                              documents: prev.documents.map((d, i) => 
                                i === index ? {...d, downloaded: true} : d
                              )
                            }));
                          }}>Download</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="offline-section">
                <h4>📋 Offline Forms</h4>
                <div className="offline-items">
                  {offlineData.forms.map((form, index) => (
                    <div key={index} className="offline-item">
                      <div className="item-info">
                        <strong>{form.name}</strong>
                        <span>Last modified: {form.lastModified}</span>
                      </div>
                      <div className="item-status">
                        <span className={`form-status ${form.status.toLowerCase()}`}>
                          {form.status}
                        </span>
                        <button className="edit-btn" onClick={() => setActiveView('form-editor')}>
                          Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sync-section">
                <h4>🔄 Data Synchronization</h4>
                <div className="sync-info">
                  <p>Last synced: {new Date().toLocaleString()}</p>
                  <button className="sync-btn" onClick={() => {
                    setOfflineData(prev => ({...prev, syncStatus: 'Syncing'}));
                    setTimeout(() => {
                      setOfflineData(prev => ({...prev, syncStatus: 'Connected'}));
                    }, 2000);
                  }}>
                    Sync Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'benefits':
        const [benefitsData, setBenefitsData] = useState([
          {
            id: 1,
            name: 'Education Scholarship',
            category: 'Education',
            amount: '₹50,000',
            eligibility: 'Students with family income < ₹8,00,000',
            status: 'Available',
            deadline: '2024-03-31'
          },
          {
            id: 2,
            name: 'Housing Subsidy',
            category: 'Housing',
            amount: '₹2,50,000',
            eligibility: 'First-time home buyers with income < ₹18,00,000',
            status: 'Available',
            deadline: '2024-12-31'
          },
          {
            id: 3,
            name: 'Employment Training',
            category: 'Employment',
            amount: '₹15,000/month',
            eligibility: 'Unemployed youth aged 18-35',
            status: 'Available',
            deadline: 'Ongoing'
          }
        ]);

        return (
          <div className="feature-content">
            <h3>🎯 Available Benefits</h3>
            <div className="benefits-container">
              <div className="benefits-stats">
                <div className="stat-card">
                  <div className="stat-number">{benefitsData.length}</div>
                  <div className="stat-label">Available Benefits</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">₹8,15,000</div>
                  <div className="stat-label">Total Value</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">3</div>
                  <div className="stat-label">Categories</div>
                </div>
              </div>

              <div className="benefits-grid">
                {benefitsData.map(benefit => (
                  <div key={benefit.id} className="benefit-card">
                    <div className="benefit-header">
                      <h4>{benefit.name}</h4>
                      <span className={`benefit-category ${benefit.category.toLowerCase()}`}>
                        {benefit.category}
                      </span>
                    </div>
                    <div className="benefit-details">
                      <div className="benefit-amount">{benefit.amount}</div>
                      <p className="benefit-eligibility">{benefit.eligibility}</p>
                      <div className="benefit-deadline">
                        <strong>Deadline:</strong> {benefit.deadline}
                      </div>
                    </div>
                    <div className="benefit-actions">
                      <button className="apply-btn" onClick={() => {
                        setBenefitsData(prev => prev.map(b => 
                          b.id === benefit.id ? {...b, status: 'Applied'} : b
                        ));
                      }}>
                        {benefit.status === 'Applied' ? 'Applied ✓' : 'Apply Now'}
                      </button>
                      <button className="learn-more-btn" onClick={() => setActiveView('benefit-details')}>
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'ai-assist':
        const [chatMessages, setChatMessages] = useState([
          { type: 'ai', message: 'Hello! I\'m your AI assistant. How can I help you with government services today?' }
        ]);
        const [inputMessage, setInputMessage] = useState('');

        const sendMessage = () => {
          if (!inputMessage.trim()) return;
          
          const userMessage = { type: 'user', message: inputMessage };
          setChatMessages(prev => [...prev, userMessage]);
          
          // Simulate AI response
          setTimeout(() => {
            const responses = [
              'I can help you with that! Let me provide you with the relevant information.',
              'Based on your query, here are the steps you need to follow...',
              'For this service, you\'ll need to submit the following documents...',
              'The processing time for this application is typically 7-15 business days.',
              'You can track your application status using your reference number.'
            ];
            const aiResponse = { 
              type: 'ai', 
              message: responses[Math.floor(Math.random() * responses.length)]
            };
            setChatMessages(prev => [...prev, aiResponse]);
          }, 1000);
          
          setInputMessage('');
        };

        const handleSuggestion = (suggestion) => {
          setInputMessage(suggestion);
          sendMessage();
        };

        return (
          <div className="feature-content">
            <h3>🤖 AI Assistant</h3>
            <div className="ai-container">
              <div className="chat-window">
                <div className="chat-messages">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className={`message ${msg.type}-message`}>
                      <div className="message-content">
                        <p>{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="chat-input-container">
                  <input 
                    type="text" 
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask me anything about government services..." 
                    className="ai-input" 
                  />
                  <button className="send-btn" onClick={sendMessage}>Send</button>
                </div>
              </div>
              
              <div className="ai-suggestions">
                <h4>Quick Questions:</h4>
                <div className="suggestions-grid">
                  <button className="suggestion-btn" onClick={() => handleSuggestion('How to apply for passport?')}>
                    How to apply for passport?
                  </button>
                  <button className="suggestion-btn" onClick={() => handleSuggestion('Check application status')}>
                    Check application status
                  </button>
                  <button className="suggestion-btn" onClick={() => handleSuggestion('Required documents for Aadhaar')}>
                    Required documents for Aadhaar
                  </button>
                  <button className="suggestion-btn" onClick={() => handleSuggestion('How to download certificates?')}>
                    How to download certificates?
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'support':
        const [supportTickets, setSupportTickets] = useState([
          { id: 'TKT001', subject: 'Document verification issue', status: 'Open', priority: 'High', date: '2024-01-20' },
          { id: 'TKT002', subject: 'Payment not reflected', status: 'Resolved', priority: 'Medium', date: '2024-01-18' }
        ]);
        const [newTicket, setNewTicket] = useState({
          subject: '',
          category: 'technical',
          priority: 'medium',
          description: ''
        });

        const submitTicket = () => {
          if (!newTicket.subject || !newTicket.description) return;
          
          const ticket = {
            id: `TKT${String(supportTickets.length + 1).padStart(3, '0')}`,
            subject: newTicket.subject,
            status: 'Open',
            priority: newTicket.priority.charAt(0).toUpperCase() + newTicket.priority.slice(1),
            date: new Date().toISOString().split('T')[0]
          };
          
          setSupportTickets([ticket, ...supportTickets]);
          setNewTicket({ subject: '', category: 'technical', priority: 'medium', description: '' });
        };

        return (
          <div className="feature-content">
            <h3>🎧 Support Center</h3>
            <div className="support-container">
              <div className="support-stats">
                <div className="stat-card">
                  <div className="stat-number">{supportTickets.filter(t => t.status === 'Open').length}</div>
                  <div className="stat-label">Open Tickets</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{supportTickets.filter(t => t.status === 'Resolved').length}</div>
                  <div className="stat-label">Resolved</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">24/7</div>
                  <div className="stat-label">Support Available</div>
                </div>
              </div>

              <div className="support-sections">
                <div className="new-ticket-section">
                  <h4>Create New Support Ticket</h4>
                  <div className="ticket-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Subject</label>
                        <input 
                          type="text" 
                          className="form-input"
                          value={newTicket.subject}
                          onChange={(e) => setNewTicket({...newTicket, subject: e.target.value})}
                          placeholder="Brief description of the issue"
                        />
                      </div>
                      <div className="form-group">
                        <label>Category</label>
                        <select 
                          className="form-select"
                          value={newTicket.category}
                          onChange={(e) => setNewTicket({...newTicket, category: e.target.value})}
                        >
                          <option value="technical">Technical Issue</option>
                          <option value="account">Account Related</option>
                          <option value="payment">Payment Issue</option>
                          <option value="document">Document Related</option>
                          <option value="general">General Inquiry</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Priority</label>
                      <select 
                        className="form-select"
                        value={newTicket.priority}
                        onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea 
                        className="form-textarea"
                        rows="4"
                        value={newTicket.description}
                        onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                        placeholder="Detailed description of your issue"
                      ></textarea>
                    </div>
                    <button className="submit-btn" onClick={submitTicket}>
                      Submit Ticket
                    </button>
                  </div>
                </div>

                <div className="tickets-section">
                  <h4>Your Support Tickets</h4>
                  <div className="tickets-list">
                    {supportTickets.map(ticket => (
                      <div key={ticket.id} className="ticket-item">
                        <div className="ticket-header">
                          <span className="ticket-id">#{ticket.id}</span>
                          <span className={`ticket-status ${ticket.status.toLowerCase()}`}>
                            {ticket.status}
                          </span>
                        </div>
                        <div className="ticket-details">
                          <h5>{ticket.subject}</h5>
                          <div className="ticket-meta">
                            <span className={`priority ${ticket.priority.toLowerCase()}`}>
                              {ticket.priority} Priority
                            </span>
                            <span className="ticket-date">
                              Created: {new Date(ticket.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="ticket-actions">
                          <button className="view-btn" onClick={() => setActiveView('ticket-details')}>
                            View Details
                          </button>
                          {ticket.status === 'Open' && (
                            <button className="update-btn" onClick={() => {
                              setSupportTickets(prev => prev.map(t => 
                                t.id === ticket.id ? {...t, status: 'In Progress'} : t
                              ));
                            }}>
                              Update
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="feature-content">
            <h3>Feature Not Available</h3>
            <p>This feature is currently under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="feature-container">
      <div className="feature-header">
        <button className="close-btn" onClick={onClose}>✕</button>
      </div>
      {renderFeatureContent()}
    </div>
  );
};

export default FeatureContainer;
