import React, { useState } from 'react';

const Payments = () => {
  const [paymentHistory] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [newPayment, setNewPayment] = useState({
    service: 'Scholarship Application',
    amount: '',
    method: 'UPI'
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return '#10b981';
      case 'Pending': return '#f59e0b';
      case 'Failed': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return '✅';
      case 'Pending': return '⏳';
      case 'Failed': return '❌';
      default: return '💳';
    }
  };

  const totalPaid = paymentHistory
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingAmount = paymentHistory
    .filter(p => p.status === 'Pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const handlePayment = () => {
    alert(`Payment of ₹${newPayment.amount} for ${newPayment.service} initiated via ${newPayment.method}`);
    setShowPaymentForm(false);
    setNewPayment({ service: 'Scholarship Application', amount: '', method: 'UPI' });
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
          💳 Payments & Billing
        </h2>

        {!selectedPayment && !showPaymentForm ? (
          <div>
            {/* Payment Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                padding: '2rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💰</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>₹{totalPaid}</div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Total Paid</div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                color: 'white',
                padding: '2rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(245, 158, 11, 0.3)'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⏳</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>₹{pendingAmount}</div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Pending</div>
              </div>
              <div style={{
                background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                color: 'white',
                padding: '2rem',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊</div>
                <div style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{paymentHistory.length}</div>
                <div style={{ fontSize: '1rem', opacity: 0.9 }}>Transactions</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
              <button 
                onClick={() => setShowPaymentForm(true)}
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
                💳 Make Payment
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
                📄 Download Receipt
              </button>
            </div>

            {/* Payment History */}
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
              Payment History
            </h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {paymentHistory.length === 0 ? (
                <div style={{
                  padding: '4rem',
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  borderRadius: '12px',
                  border: '2px dashed #cbd5e1',
                  color: '#64748b'
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1.5rem', opacity: 0.5 }}>💳</div>
                  <h4 style={{ color: '#475569', marginBottom: '1rem', fontSize: '1.5rem' }}>No Payment History</h4>
                  <p style={{ margin: 0, fontSize: '1.1rem' }}>
                    Your payment transactions will appear here
                  </p>
                </div>
              ) : (
                paymentHistory.map((payment) => (
                  <div 
                    key={payment.id}
                    style={{
                      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      border: '2px solid #e2e8f0',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => setSelectedPayment(payment)}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ 
                          background: getStatusColor(payment.status),
                          color: 'white',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.2rem'
                        }}>
                          {getStatusIcon(payment.status)}
                        </div>
                        <div>
                          <h4 style={{ color: '#1e293b', margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: '600' }}>
                            {payment.type}
                          </h4>
                          <p style={{ color: '#64748b', margin: '0', fontSize: '0.9rem' }}>
                            {payment.service} • {payment.date}
                          </p>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#1e293b', fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.25rem' }}>
                          ₹{payment.amount}
                        </div>
                        <div style={{ 
                          background: getStatusColor(payment.status),
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '12px',
                          fontSize: '0.8rem',
                          fontWeight: '600'
                        }}>
                          {payment.status}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : showPaymentForm ? (
          <div>
            <button 
              onClick={() => setShowPaymentForm(false)}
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
              ← Back to Payments
            </button>

            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              <h3 style={{ color: '#1e293b', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '700', textAlign: 'center' }}>
                💳 Make New Payment
              </h3>

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Service Type
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
                    value={newPayment.service}
                    onChange={(e) => setNewPayment({...newPayment, service: e.target.value})}
                  >
                    <option>Scholarship Application</option>
                    <option>Housing Loan Subsidy</option>
                    <option>Employment Registration</option>
                    <option>Document Verification</option>
                    <option>Certificate Fee</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Amount (₹)
                  </label>
                  <input 
                    type="number" 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({...newPayment, amount: e.target.value})}
                    placeholder="Enter amount" 
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Payment Method
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
                    value={newPayment.method}
                    onChange={(e) => setNewPayment({...newPayment, method: e.target.value})}
                  >
                    <option>UPI</option>
                    <option>Net Banking</option>
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>Wallet</option>
                  </select>
                </div>

                <button 
                  onClick={handlePayment}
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
                  💳 Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setSelectedPayment(null)}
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
              ← Back to Payment History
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
                    Payment Details
                  </h3>
                  <p style={{ color: '#64748b', margin: '0', fontSize: '1rem' }}>
                    Transaction ID: {selectedPayment.transactionId}
                  </p>
                </div>
                <div style={{ 
                  background: getStatusColor(selectedPayment.status),
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  {getStatusIcon(selectedPayment.status)} {selectedPayment.status}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{ 
                  background: 'rgba(99, 102, 241, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px'
                }}>
                  <div style={{ color: '#6366f1', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Service</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedPayment.service}</div>
                </div>
                <div style={{ 
                  background: 'rgba(16, 185, 129, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px'
                }}>
                  <div style={{ color: '#10b981', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Amount</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>₹{selectedPayment.amount}</div>
                </div>
                <div style={{ 
                  background: 'rgba(245, 158, 11, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px'
                }}>
                  <div style={{ color: '#f59e0b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Payment Method</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedPayment.method}</div>
                </div>
                <div style={{ 
                  background: 'rgba(139, 92, 246, 0.1)', 
                  padding: '1.5rem', 
                  borderRadius: '12px'
                }}>
                  <div style={{ color: '#8b5cf6', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Date</div>
                  <div style={{ color: '#1e293b', fontWeight: '700', fontSize: '1.1rem' }}>{selectedPayment.date}</div>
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
                  📄 Download Receipt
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
                  🔄 Retry Payment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;
