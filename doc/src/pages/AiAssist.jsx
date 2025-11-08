import React, { useState } from 'react';

const AiAssist = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      message: 'Hello! I\'m your AI Assistant for DocAssist. How can I help you today?',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    'How do I upload documents?',
    'What documents do I need for scholarship?',
    'How to track my application status?',
    'What are the eligibility criteria?', 
    'How to make payments?',
    'How to check benefits?'
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        message: getBotResponse(inputMessage),
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('upload') || message.includes('document')) {
      return 'To upload documents: 1) Go to Documents section 2) Click "Upload Document" 3) Select document type 4) Choose file and upload. Supported formats: PDF, JPG, PNG (Max 10MB)';
    } else if (message.includes('scholarship') || message.includes('eligibility')) {
      return 'For scholarships, you typically need: Aadhaar Card, Income Certificate, Educational certificates, Bank details. Use our Eligibility Checker to see which schemes you qualify for!';
    } else if (message.includes('track') || message.includes('status')) {
      return 'To track applications: Go to Application Tracking section where you can see real-time status, progress percentage, and estimated completion dates for all your submissions.';
    } else if (message.includes('payment')) {
      return 'For payments: Visit the Payments section to make new payments, view transaction history, and download receipts. We support UPI, Net Banking, Cards, and Wallets.';
    } else if (message.includes('benefit')) {
      return 'Check the Benefits section to see available government schemes, apply for new benefits, and track your existing benefit applications.';
    } else {
      return 'I can help you with document uploads, application tracking, eligibility checking, payments, and benefits. What specific assistance do you need?';
    }
  };

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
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
        backdropFilter: 'blur(10px)',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{ 
          color: '#2c3e50', 
          marginBottom: '2rem',
          fontSize: '2rem',
          fontWeight: '700',
          textAlign: 'center'
        }}>
          🤖 AI Assistant
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', height: '600px' }}>
          {/* Chat Area */}
          <div style={{
            background: '#f8fafc',
            borderRadius: '16px',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            border: '2px solid #e2e8f0'
          }}>
            {/* Messages */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              marginBottom: '1rem',
              paddingRight: '0.5rem'
            }}>
              {messages.map((msg) => (
                <div key={msg.id} style={{
                  display: 'flex',
                  justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '1rem'
                }}>
                  <div style={{
                    maxWidth: '70%',
                    padding: '1rem',
                    borderRadius: '16px',
                    background: msg.type === 'user' 
                      ? 'linear-gradient(45deg, #667eea, #764ba2)' 
                      : 'white',
                    color: msg.type === 'user' ? 'white' : '#2c3e50',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    border: msg.type === 'bot' ? '2px solid #e2e8f0' : 'none'
                  }}>
                    <p style={{ margin: '0 0 0.5rem 0', lineHeight: '1.5' }}>{msg.message}</p>
                    <small style={{ opacity: 0.7, fontSize: '0.8rem' }}>{msg.timestamp}</small>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{
                    padding: '1rem',
                    borderRadius: '16px',
                    background: 'white',
                    border: '2px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#667eea', animation: 'pulse 1.5s infinite' }}></div>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#667eea', animation: 'pulse 1.5s infinite 0.5s' }}></div>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#667eea', animation: 'pulse 1.5s infinite 1s' }}></div>
                      <span style={{ marginLeft: '0.5rem', color: '#64748b' }}>AI is typing...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your question here..."
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '2px solid #e2e8f0',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
              <button
                onClick={handleSendMessage}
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
                Send
              </button>
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div style={{
            background: '#f8fafc',
            borderRadius: '16px',
            padding: '1.5rem',
            border: '2px solid #e2e8f0'
          }}>
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: '600' }}>
              Quick Questions
            </h3>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  style={{
                    background: 'white',
                    border: '2px solid #e2e8f0',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '0.9rem',
                    color: '#2c3e50',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'white';
                    e.target.style.color = '#2c3e50';
                  }}
                >
                  {question}
                </button>
              ))}
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ color: '#2c3e50', marginBottom: '1rem', fontSize: '1rem', fontWeight: '600' }}>
                Need More Help?
              </h4>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                <button style={{
                  background: 'linear-gradient(45deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  📞 Contact Support
                </button>
                <button style={{
                  background: 'linear-gradient(45deg, #3b82f6, #2563eb)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  📖 User Guide
                </button>
                <button style={{
                  background: 'linear-gradient(45deg, #8b5cf6, #7c3aed)',
                  color: 'white',
                  border: 'none',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  🎥 Video Tutorials
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiAssist;
