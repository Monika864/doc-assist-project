import React, { useState } from 'react';

const Feedback = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [newFeedback, setNewFeedback] = useState({
    type: 'Service Feedback',
    service: 'Document Verification',
    rating: 5,
    comment: ''
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Reviewed': return '#10b981';
      case 'Acknowledged': return '#6366f1';
      case 'Under Review': return '#f59e0b';
      case 'Resolved': return '#059669';
      default: return '#6b7280';
    }
  };

  const getRatingStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const handleSubmitFeedback = () => {
    if (!newFeedback.comment.trim()) {
      alert('Please enter your feedback comment');
      return;
    }
    const newFeedbackItem = {
      id: `FB${feedbackList.length + 1}`,
      type: newFeedback.type,
      service: newFeedback.service,
      rating: newFeedback.rating,
      comment: newFeedback.comment,
      date: new Date().toISOString().split('T')[0],
      status: 'Under Review'
    };
    setFeedbackList([...feedbackList, newFeedbackItem]);
    alert(`Feedback submitted successfully! Thank you for your ${newFeedback.type.toLowerCase()}.`);
    setShowFeedbackForm(false);
    setNewFeedback({
      type: 'Service Feedback',
      service: 'Document Verification',
      rating: 5,
      comment: ''
    });
  };

  const averageRating = feedbackList.length > 0 ? feedbackList.reduce((sum, fb) => sum + fb.rating, 0) / feedbackList.length : 0;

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
          💬 Feedback & Reviews
        </h2>

        {!showFeedbackForm ? (
          <div>
            {/* Feedback Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                color: 'white',
                padding: '2rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⭐</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{averageRating.toFixed(1)}</div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Average Rating</div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                padding: '2rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📝</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{feedbackList.length}</div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Total Feedback</div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: 'white',
                padding: '2rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(245, 158, 11, 0.3)'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔄</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                  {feedbackList.filter(fb => fb.status === 'Under Review').length}
                </div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Under Review</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
              <button 
                onClick={() => setShowFeedbackForm(true)}
                style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                ✍️ Submit Feedback
              </button>
              <button style={{
                background: 'linear-gradient(45deg, #6366f1, #4f46e5)',
                color: 'white',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1.1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                📊 View Analytics
              </button>
            </div>

            {/* Feedback History */}
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
              Your Feedback History
            </h3>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {feedbackList.length === 0 ? (
                <div style={{
                  padding: '4rem',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  borderRadius: '16px',
                  border: '2px dashed #cbd5e1',
                  color: '#64748b'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1.5rem', opacity: 0.5 }}>💬</div>
                  <h4 style={{ color: '#475569', marginBottom: '1rem', fontSize: '1.5rem' }}>No Feedback Submitted</h4>
                  <p style={{ margin: '0 0 2rem 0', fontSize: '1.1rem' }}>
                    Share your experience to help us improve our services
                  </p>
                  <button 
                    onClick={() => setShowFeedbackForm(true)}
                    style={{
                      background: 'linear-gradient(45deg, #10b981, #059669)',
                      color: 'white',
                      border: 'none',
                      padding: '1rem 2rem',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '1rem'
                    }}
                  >
                    ✍️ Submit Your First Feedback
                  </button>
                </div>
              ) : (
                feedbackList.map((feedback) => (
                  <div 
                    key={feedback.id}
                    style={{
                      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                      borderRadius: '16px',
                      padding: '2rem',
                      border: '2px solid #e2e8f0',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                      <div>
                        <h4 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.25rem', fontWeight: '600' }}>
                          {feedback.type}
                        </h4>
                        <p style={{ color: '#64748b', margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
                          Service: {feedback.service} • {feedback.date}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ color: '#f59e0b', fontSize: '1.2rem' }}>
                            {getRatingStars(feedback.rating)}
                          </span>
                          <span style={{ color: '#64748b', fontSize: '0.9rem' }}>
                            ({feedback.rating}/5)
                          </span>
                        </div>
                      </div>
                      <div style={{ 
                        background: getStatusColor(feedback.status),
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: '600'
                      }}>
                        {feedback.status}
                      </div>
                    </div>

                    <div style={{
                      background: 'rgba(99, 102, 241, 0.05)',
                      padding: '1rem',
                      borderRadius: '8px',
                      borderLeft: '4px solid #6366f1'
                    }}>
                      <p style={{ color: '#1e293b', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' }}>
                        "{feedback.comment}"
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button style={{
                        background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '500',
                        fontSize: '0.9rem'
                      }}>
                        📝 Edit
                      </button>
                      <button style={{
                        background: 'linear-gradient(45deg, #10b981, #059669)',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '500',
                        fontSize: '0.9rem'
                      }}>
                        👁️ View Response
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setShowFeedbackForm(false)}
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
              ← Back to Feedback
            </button>

            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0',
              maxWidth: '700px',
              margin: '0 auto'
            }}>
              <h3 style={{ color: '#1e293b', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '700', textAlign: 'center' }}>
                ✍️ Submit Your Feedback
              </h3>

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                      Feedback Type
                    </label>
                    <select 
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={newFeedback.type}
                      onChange={(e) => setNewFeedback({...newFeedback, type: e.target.value})}
                    >
                      <option>Service Feedback</option>
                      <option>Website Feedback</option>
                      <option>Complaint</option>
                      <option>Suggestion</option>
                      <option>Compliment</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                      Service/Area
                    </label>
                    <select 
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={newFeedback.service}
                      onChange={(e) => setNewFeedback({...newFeedback, service: e.target.value})}
                    >
                      <option>Document Verification</option>
                      <option>Application Processing</option>
                      <option>Online Portal</option>
                      <option>Customer Service</option>
                      <option>Payment System</option>
                      <option>Location Services</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Rating
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setNewFeedback({...newFeedback, rating: star})}
                        style={{
                          background: 'none',
                          border: 'none',
                          fontSize: '2rem',
                          color: star <= newFeedback.rating ? '#f59e0b' : '#d1d5db',
                          cursor: 'pointer',
                          padding: '0.25rem'
                        }}
                      >
                        ★
                      </button>
                    ))}
                    <span style={{ marginLeft: '1rem', color: '#64748b', fontWeight: '500' }}>
                      {newFeedback.rating}/5 stars
                    </span>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Your Feedback
                  </label>
                  <textarea 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem',
                      minHeight: '120px',
                      resize: 'vertical',
                      fontFamily: 'inherit'
                    }}
                    value={newFeedback.comment}
                    onChange={(e) => setNewFeedback({...newFeedback, comment: e.target.value})}
                    placeholder="Please share your detailed feedback, suggestions, or concerns..."
                  />
                </div>

                <button 
                  onClick={handleSubmitFeedback}
                  style={{
                    background: 'linear-gradient(45deg, #10b981, #059669)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    marginTop: '1rem'
                  }}
                >
                  📤 Submit Feedback
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feedback;
