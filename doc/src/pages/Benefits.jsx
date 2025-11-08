import React, { useState } from 'react';

const Benefits = () => {
  const [activeTab, setActiveTab] = useState('available');

  const [availableBenefits] = useState([
    {
      id: 1,
      name: 'PM Kisan Samman Nidhi',
      category: 'Agriculture',
      amount: '₹6,000/year',
      description: 'Financial support to small and marginal farmers',
      eligibility: 'Small & marginal farmers with cultivable land',
      status: 'Available',
      deadline: '2024-03-31',
      icon: '🌾'
    },
    {
      id: 2,
      name: 'Pradhan Mantri Awas Yojana',
      category: 'Housing',
      amount: '₹2.5 Lakh subsidy',
      description: 'Housing for all scheme with interest subsidy',
      eligibility: 'EWS, LIG, MIG categories',
      status: 'Available',
      deadline: '2024-12-31',
      icon: '🏠'
    },
    {
      id: 3,
      name: 'Ayushman Bharat',
      category: 'Healthcare',
      amount: '₹5 Lakh coverage',
      description: 'Health insurance for economically vulnerable families',
      eligibility: 'SECC database beneficiaries',
      status: 'Available',
      deadline: 'Ongoing',
      icon: '🏥'
    },
    {
      id: 4,
      name: 'PM Scholarship Scheme',
      category: 'Education',
      amount: '₹2,500/month',
      description: 'Scholarship for children of armed forces personnel',
      eligibility: 'Children of ex-servicemen and serving personnel',
      status: 'Available',
      deadline: '2024-02-28',
      icon: '🎓'
    },
    {
      id: 5,
      name: 'Mudra Loan Scheme',
      category: 'Business',
      amount: 'Up to ₹10 Lakh',
      description: 'Collateral-free loans for micro enterprises',
      eligibility: 'Non-corporate, non-farm enterprises',
      status: 'Available',
      deadline: 'Ongoing',
      icon: '💼'
    },
    {
      id: 6,
      name: 'Jan Aushadhi Scheme',
      category: 'Healthcare',
      amount: '50-90% discount',
      description: 'Affordable generic medicines',
      eligibility: 'All citizens',
      status: 'Available',
      deadline: 'Ongoing',
      icon: '💊'
    }
  ]);

  const [appliedBenefits] = useState([]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return '#10b981';
      case 'Approved': return '#10b981';
      case 'Active': return '#3b82f6';
      case 'Under Review': return '#f59e0b';
      case 'Rejected': return '#ef4444';
      case 'Expired': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Agriculture': return '#10b981';
      case 'Housing': return '#3b82f6';
      case 'Healthcare': return '#ef4444';
      case 'Education': return '#8b5cf6';
      case 'Business': return '#f59e0b';
      default: return '#6b7280';
    }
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
          🎁 Government Benefits & Schemes
        </h2>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '2px solid #e2e8f0'
        }}>
          <button
            onClick={() => setActiveTab('available')}
            style={{
              background: activeTab === 'available' ? 'linear-gradient(45deg, #667eea, #764ba2)' : 'transparent',
              color: activeTab === 'available' ? 'white' : '#64748b',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '12px 12px 0 0',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
          >
            📋 Available Benefits
          </button>
          <button
            onClick={() => setActiveTab('applied')}
            style={{
              background: activeTab === 'applied' ? 'linear-gradient(45deg, #667eea, #764ba2)' : 'transparent',
              color: activeTab === 'applied' ? 'white' : '#64748b',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '12px 12px 0 0',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
          >
            ✅ My Benefits
          </button>
        </div>

        {/* Available Benefits Tab */}
        {activeTab === 'available' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 style={{ color: '#2c3e50', margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
                Available Government Schemes
              </h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <select style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  border: '2px solid #e2e8f0',
                  background: 'white',
                  cursor: 'pointer'
                }}>
                  <option>All Categories</option>
                  <option>Agriculture</option>
                  <option>Housing</option>
                  <option>Healthcare</option>
                  <option>Education</option>
                  <option>Business</option>
                </select>
                <button style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  🔍 Filter
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
              {availableBenefits.map((benefit) => (
                <div 
                  key={benefit.id}
                  style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                    borderRadius: '16px',
                    padding: '2rem',
                    border: '2px solid #e2e8f0',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-5px)';
                    e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ fontSize: '2.5rem' }}>{benefit.icon}</div>
                      <div>
                        <h4 style={{ color: '#1e293b', margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: '700' }}>
                          {benefit.name}
                        </h4>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span style={{ 
                            background: getCategoryColor(benefit.category),
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                          }}>
                            {benefit.category}
                          </span>
                          <span style={{ 
                            background: getStatusColor(benefit.status),
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                          }}>
                            {benefit.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ color: '#10b981', fontWeight: '700', fontSize: '1.1rem' }}>
                        {benefit.amount}
                      </div>
                      <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
                        Deadline: {benefit.deadline}
                      </div>
                    </div>
                  </div>

                  <p style={{ color: '#64748b', margin: '0 0 1rem 0', lineHeight: '1.5' }}>
                    {benefit.description}
                  </p>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <h5 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '0.9rem', fontWeight: '600' }}>
                      Eligibility:
                    </h5>
                    <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>
                      {benefit.eligibility}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button style={{
                      background: 'linear-gradient(45deg, #667eea, #764ba2)',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      flex: 1
                    }}>
                      📝 Apply Now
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
                      📖 Learn More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Applied Benefits Tab */}
        {activeTab === 'applied' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h3 style={{ color: '#2c3e50', margin: 0, fontSize: '1.5rem', fontWeight: '600' }}>
                My Applied Benefits
              </h3>
              <div style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                borderRadius: '12px',
                padding: '1rem 2rem',
                border: '2px solid #e2e8f0'
              }}>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: '#10b981', fontWeight: '700', fontSize: '1.5rem' }}>
                      {appliedBenefits.filter(b => b.status === 'Active' || b.status === 'Approved').length}
                    </div>
                    <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Active</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: '#f59e0b', fontWeight: '700', fontSize: '1.5rem' }}>
                      {appliedBenefits.filter(b => b.status === 'Under Review').length}
                    </div>
                    <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Pending</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: '#3b82f6', fontWeight: '700', fontSize: '1.5rem' }}>₹0</div>
                    <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Monthly Benefit</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '2rem' }}>
              {appliedBenefits.length === 0 ? (
                <div style={{
                  padding: '4rem',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  borderRadius: '16px',
                  border: '2px dashed #cbd5e1',
                  color: '#64748b'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1.5rem', opacity: 0.5 }}>🎁</div>
                  <h4 style={{ color: '#475569', marginBottom: '1rem', fontSize: '1.5rem' }}>No Applied Benefits</h4>
                  <p style={{ margin: '0 0 2rem 0', fontSize: '1.1rem' }}>
                    You haven't applied for any benefits yet. Browse available schemes to get started.
                  </p>
                  <button 
                    onClick={() => setActiveTab('available')}
                    style={{
                      background: 'linear-gradient(45deg, #667eea, #764ba2)',
                      color: 'white',
                      border: 'none',
                      padding: '1rem 2rem',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '1rem'
                    }}
                  >
                    📋 Browse Available Benefits
                  </button>
                </div>
              ) : (
                appliedBenefits.map((benefit) => (
                  <div 
                    key={benefit.id}
                    style={{
                      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                      borderRadius: '16px',
                      padding: '2rem',
                      border: '2px solid #e2e8f0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                      <div style={{ fontSize: '3rem' }}>{benefit.icon}</div>
                      <div>
                        <h4 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>
                          {benefit.name}
                        </h4>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ color: '#64748b', fontSize: '0.9rem' }}>
                            Application ID: <strong>{benefit.applicationId}</strong>
                          </span>
                          <span style={{ 
                            background: getStatusColor(benefit.status),
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: '600'
                          }}>
                            {benefit.status}
                          </span>
                        </div>
                        <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                          Applied: {benefit.appliedDate} • Amount: <strong style={{ color: '#10b981' }}>{benefit.amount}</strong>
                        </div>
                        {benefit.nextInstallment && (
                          <div style={{ color: '#3b82f6', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                            Next Installment: {benefit.nextInstallment}
                          </div>
                        )}
                        {benefit.validTill && (
                          <div style={{ color: '#3b82f6', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                            Valid Till: {benefit.validTill}
                          </div>
                        )}
                        {benefit.expectedDecision && (
                          <div style={{ color: '#f59e0b', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                            Expected Decision: {benefit.expectedDecision}
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button style={{
                        background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}>
                        📊 View Details
                      </button>
                      {benefit.status === 'Active' && (
                        <button style={{
                          background: 'linear-gradient(45deg, #10b981, #059669)',
                          color: 'white',
                          border: 'none',
                          padding: '0.75rem 1.5rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}>
                          💳 Download Certificate
                        </button>
                      )}
                      {benefit.status === 'Under Review' && (
                        <button style={{
                          background: 'linear-gradient(45deg, #f59e0b, #d97706)',
                          color: 'white',
                          border: 'none',
                          padding: '0.75rem 1.5rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}>
                          📋 Track Status
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Quick Actions */}
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              marginTop: '2rem'
            }}>
              <h4 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem', fontWeight: '600' }}>
                🚀 Quick Actions
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <button style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '1rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  textAlign: 'center'
                }}>
                  📋 Check Eligibility
                </button>
                <button style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '1rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  textAlign: 'center'
                }}>
                  📊 Benefits Calculator
                </button>
                <button style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '1rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  textAlign: 'center'
                }}>
                  📞 Get Help
                </button>
                <button style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '1rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  textAlign: 'center'
                }}>
                  📱 Mobile App
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Benefits;
