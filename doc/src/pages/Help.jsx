import React, { useState } from 'react'
import '../styles/Pages.css'

const Help = () => {
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const helpCategories = [
    { id: 'general', name: 'General Help', icon: '❓' },
    { id: 'account', name: 'Account Issues', icon: '👤' },
    { id: 'documents', name: 'Documents', icon: '📄' },
    { id: 'applications', name: 'Applications', icon: '📋' },
    { id: 'payments', name: 'Payments', icon: '💳' },
    { id: 'technical', name: 'Technical', icon: '🔧' }
  ];

  const faqs = [
    {
      id: 1,
      category: 'general',
      question: 'How do I create an account on DocAssist?',
      answer: 'Click on the "Sign Up" button on the homepage. Fill in your personal details, verify your email, and complete the registration process. You must be 18+ to create an individual account.'
    },
    {
      id: 2,
      category: 'general',
      question: 'What services are available on DocAssist?',
      answer: 'DocAssist provides document management, government scheme applications, eligibility checking, application tracking, payment services, and location-based government service finder.'
    },
    {
      id: 3,
      category: 'account',
      question: 'I forgot my password. How can I reset it?',
      answer: 'Click on "Forgot Password" on the login page. Enter your registered email address, and you will receive a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
      id: 4,
      category: 'account',
      question: 'Can I have a family account?',
      answer: 'Yes! During registration, you can choose to create a family account. This allows you to manage documents and applications for multiple family members under one account.'
    },
    {
      id: 5,
      category: 'documents',
      question: 'What documents can I upload?',
      answer: 'You can upload Aadhaar Card, PAN Card, Passport, Driving License, Voter ID, Caste Certificate, Income Certificate, and other government-issued documents. Supported formats: PDF, JPG, PNG.'
    },
    {
      id: 6,
      category: 'documents',
      question: 'How long does document verification take?',
      answer: 'Document verification typically takes 2-5 business days. You will receive notifications about the verification status. Ensure your documents are clear and all details are visible.'
    },
    {
      id: 7,
      category: 'applications',
      question: 'How do I track my application status?',
      answer: 'Go to "Application Tracking" in the sidebar menu. You can view all your applications with their current status, expected completion dates, and any required actions.'
    },
    {
      id: 8,
      category: 'applications',
      question: 'Can I edit my application after submission?',
      answer: 'Applications cannot be edited after submission. However, you can contact support for urgent changes or submit a new application if needed.'
    },
    {
      id: 9,
      category: 'payments',
      question: 'What payment methods are accepted?',
      answer: 'We accept UPI, Net Banking, Credit/Debit Cards, and Digital Wallets. All payments are processed through secure government-approved payment gateways.'
    },
    {
      id: 10,
      category: 'technical',
      question: 'The website is not loading properly. What should I do?',
      answer: 'Try refreshing the page, clearing your browser cache, or using a different browser. Ensure you have a stable internet connection. Contact technical support if the issue persists.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (faqId) => {
    setExpandedFaq(expandedFaq === faqId ? null : faqId);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🆘 Help & Support</h1>
        <p>Find answers to your questions or get in touch with our support team</p>
      </div>

      <div className="help-sections">
        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-card" onClick={() => alert('Opening user guide...')}>
              <span className="action-icon">📖</span>
              <h3>User Guide</h3>
              <p>Step-by-step tutorials</p>
            </button>
            <button className="action-card" onClick={() => alert('Opening video tutorials...')}>
              <span className="action-icon">🎥</span>
              <h3>Video Tutorials</h3>
              <p>Watch how-to videos</p>
            </button>
            <button className="action-card" onClick={() => alert('Downloading forms...')}>
              <span className="action-icon">📋</span>
              <h3>Download Forms</h3>
              <p>Printable application forms</p>
            </button>
            <button className="action-card" onClick={() => alert('Opening system status...')}>
              <span className="action-icon">🔍</span>
              <h3>System Status</h3>
              <p>Check service availability</p>
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="category-filters">
            {helpCategories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="filter-icon">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filteredFaqs.map(faq => (
              <div key={faq.id} className="faq-item">
                <button 
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <span className={`faq-toggle ${expandedFaq === faq.id ? 'expanded' : ''}`}>
                    ▼
                  </span>
                </button>
                {expandedFaq === faq.id && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Additional Help Resources */}
        <div className="resources-section">
          <h2>Additional Resources</h2>
          <div className="resources-grid">
            <div className="resource-card">
              <div className="resource-icon">📚</div>
              <h3>Knowledge Base</h3>
              <p>Browse our comprehensive help articles and guides</p>
              <button className="btn-secondary" onClick={() => alert('Opening knowledge base...')}>
                Browse Articles
              </button>
            </div>
            <div className="resource-card">
              <div className="resource-icon">🎓</div>
              <h3>Training Materials</h3>
              <p>Access training videos and documentation</p>
              <button className="btn-secondary" onClick={() => alert('Opening training materials...')}>
                View Training
              </button>
            </div>
            <div className="resource-card">
              <div className="resource-icon">💡</div>
              <h3>Tips & Tricks</h3>
              <p>Learn helpful tips to use DocAssist more effectively</p>
              <button className="btn-secondary" onClick={() => alert('Opening tips...')}>
                View Tips
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help
