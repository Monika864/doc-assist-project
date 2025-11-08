import React, { useState } from 'react';

const Support = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'Medium'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Support ticket submitted successfully! We will get back to you within 24 hours.');
    setContactForm({ name: '', email: '', subject: '', message: '', priority: 'Medium' });
  };

  const faqs = [
    {
      question: 'How do I upload documents?',
      answer: 'Go to the Documents section, click "Upload Document", select the document type, choose your file (PDF, JPG, PNG up to 10MB), and click upload.'
    },
    {
      question: 'How long does application processing take?',
      answer: 'Processing times vary by scheme: Scholarships (15-30 days), Housing schemes (30-45 days), Employment registration (7-15 days). Check Application Tracking for real-time updates.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept UPI, Net Banking, Credit/Debit Cards, and Digital Wallets. All payments are secure and encrypted.'
    },
    {
      question: 'How do I check my eligibility?',
      answer: 'Use the Eligibility Checker tool. Enter your details like age, income, category, and education level to see which schemes you qualify for.'
    },
    {
      question: 'Can I track multiple applications?',
      answer: 'Yes! The Application Tracking section shows all your submissions with individual progress bars, status updates, and estimated completion dates.'
    },
    {
      question: 'What if my document verification fails?',
      answer: 'You\'ll receive a notification with specific reasons. Re-upload the correct document or contact support for assistance.'
    }
  ];

  const supportChannels = [
    {
      title: 'Phone Support',
      description: '24/7 helpline for urgent issues',
      contact: '1800-123-4567',
      icon: '📞',
      color: '#10b981'
    },
    {
      title: 'Email Support',
      description: 'Get detailed help via email',
      contact: 'support@docassist.gov.in',
      icon: '📧',
      color: '#3b82f6'
    },
    {
      title: 'Live Chat',
      description: 'Instant chat with our agents',
      contact: 'Available 9 AM - 6 PM',
      icon: '💬',
      color: '#8b5cf6'
    },
    {
      title: 'WhatsApp',
      description: 'Quick support on WhatsApp',
      contact: '+91 98765 43210',
      icon: '📱',
      color: '#059669'
    }
  ];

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
          fontWeight: '700',
          textAlign: 'center'
        }}>
          🛠️ Support Center
        </h2>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          justifyContent: 'center',
          borderBottom: '2px solid #e2e8f0'
        }}>
          {['contact', 'faq', 'resources'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? 'linear-gradient(45deg, #667eea, #764ba2)' : 'transparent',
                color: activeTab === tab ? 'white' : '#64748b',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '12px 12px 0 0',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '1rem',
                textTransform: 'capitalize',
                transition: 'all 0.3s ease'
              }}
            >
              {tab === 'contact' ? '📞 Contact Us' : tab === 'faq' ? '❓ FAQ' : '📚 Resources'}
            </button>
          ))}
        </div>

        {/* Contact Tab */}
        {activeTab === 'contact' && (
          <div>
            {/* Support Channels */}
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: '600', textAlign: 'center' }}>
                Get in Touch
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {supportChannels.map((channel, index) => (
                  <div key={index} style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                    borderRadius: '16px',
                    padding: '2rem',
                    border: '2px solid #e2e8f0',
                    textAlign: 'center',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{channel.icon}</div>
                    <h4 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.2rem', fontWeight: '700' }}>
                      {channel.title}
                    </h4>
                    <p style={{ color: '#64748b', margin: '0 0 1rem 0', fontSize: '0.9rem' }}>
                      {channel.description}
                    </p>
                    <div style={{
                      background: channel.color,
                      color: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                      fontWeight: '600'
                    }}>
                      {channel.contact}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.3rem', fontWeight: '600', textAlign: 'center' }}>
                Submit a Support Ticket
              </h3>
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    required
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e2e8f0',
                      fontSize: '1rem'
                    }}
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    required
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e2e8f0',
                      fontSize: '1rem'
                    }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    required
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e2e8f0',
                      fontSize: '1rem'
                    }}
                  />
                  <select
                    value={contactForm.priority}
                    onChange={(e) => setContactForm({...contactForm, priority: e.target.value})}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e2e8f0',
                      fontSize: '1rem'
                    }}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
                <textarea
                  placeholder="Describe your issue in detail..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  required
                  rows="5"
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid #e2e8f0',
                    fontSize: '1rem',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem',
                    marginTop: '1rem'
                  }}
                >
                  Submit Ticket
                </button>
              </form>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '600', textAlign: 'center' }}>
              Frequently Asked Questions
            </h3>
            <div style={{ display: 'grid', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
              {faqs.map((faq, index) => (
                <div key={index} style={{
                  background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  border: '2px solid #e2e8f0'
                }}>
                  <h4 style={{ color: '#1e293b', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>
                    ❓ {faq.question}
                  </h4>
                  <p style={{ color: '#64748b', margin: 0, lineHeight: '1.6' }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '600', textAlign: 'center' }}>
              Help Resources
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                borderRadius: '16px',
                padding: '2rem',
                border: '2px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📖</div>
                <h4 style={{ color: '#1e293b', margin: '0 0 1rem 0', fontSize: '1.2rem', fontWeight: '700' }}>
                  User Manual
                </h4>
                <p style={{ color: '#64748b', margin: '0 0 1.5rem 0' }}>
                  Complete guide to using DocAssist platform
                </p>
                <button style={{
                  background: 'linear-gradient(45deg, #3b82f6, #2563eb)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  Download PDF
                </button>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                borderRadius: '16px',
                padding: '2rem',
                border: '2px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎥</div>
                <h4 style={{ color: '#1e293b', margin: '0 0 1rem 0', fontSize: '1.2rem', fontWeight: '700' }}>
                  Video Tutorials
                </h4>
                <p style={{ color: '#64748b', margin: '0 0 1.5rem 0' }}>
                  Step-by-step video guides for all features
                </p>
                <button style={{
                  background: 'linear-gradient(45deg, #ef4444, #dc2626)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  Watch Videos
                </button>
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                borderRadius: '16px',
                padding: '2rem',
                border: '2px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌐</div>
                <h4 style={{ color: '#1e293b', margin: '0 0 1rem 0', fontSize: '1.2rem', fontWeight: '700' }}>
                  Knowledge Base
                </h4>
                <p style={{ color: '#64748b', margin: '0 0 1.5rem 0' }}>
                  Searchable articles and troubleshooting guides
                </p>
                <button style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}>
                  Browse Articles
                </button>
              </div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '16px',
              padding: '2rem',
              marginTop: '2rem',
              textAlign: 'center'
            }}>
              <h4 style={{ margin: '0 0 1rem 0', fontSize: '1.3rem', fontWeight: '600' }}>
                🚀 Still Need Help?
              </h4>
              <p style={{ margin: '0 0 1.5rem 0', opacity: 0.9 }}>
                Our support team is here to help you 24/7
              </p>
              <button
                onClick={() => setActiveTab('contact')}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                Contact Support Team
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;
