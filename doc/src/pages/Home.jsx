import React from 'react'
import "../styles/Home.css";

const Home = () => {
  const handleFeatureClick = (featureType) => {
    // Dispatch custom event to trigger SideNav feature
    const event = new CustomEvent('openSideNavFeature', { 
      detail: { feature: featureType } 
    });
    window.dispatchEvent(event);
  };

  return (
    <div className="home-content">
      <div className="welcome-section">
        <h1>Welcome to DocAssist</h1>
        <p>Your comprehensive government document assistance platform</p>
      </div>
      
      <div className="card-grid">
        <div className="card">
          <h2>📄 Quick Actions</h2>
          <p>Access frequently used services and tools</p>
          <div style={{ marginTop: '1rem' }}>
            <button 
              className="btn" 
              onClick={() => handleFeatureClick('documents')}
            >
              Manage Documents
            </button>
          </div>
        </div>
        
        <div className="card">
          <h2>📈 Application Status</h2>
          <p>Track your ongoing applications and submissions</p>
          <div style={{ marginTop: '1rem' }}>
            <button 
              className="btn btn-secondary" 
              onClick={() => handleFeatureClick('tracking')}
            >
              Track Applications
            </button>
          </div>
        </div>
        
        <div className="card">
          <h2>✅ Eligibility Check</h2>
          <p>Find out which schemes and benefits you qualify for</p>
          <div style={{ marginTop: '1rem' }}>
            <button 
              className="btn btn-success" 
              onClick={() => handleFeatureClick('eligibility')}
            >
              Check Eligibility
            </button>
          </div>
        </div>
        
        <div className="card">
          <h2>🤖 AI Assistant</h2>
          <p>Get help with your queries using our AI-powered assistant</p>
          <div style={{ marginTop: '1rem' }}>
            <button 
              className="btn btn-warning" 
              onClick={() => handleFeatureClick('ai-assist')}
            >
              Get AI Help
            </button>
          </div>
        </div>

        <div className="card">
          <h2>💳 Payments</h2>
          <p>Manage your payments and transaction history</p>
          <div style={{ marginTop: '1rem' }}>
            <button 
              className="btn btn-info" 
              onClick={() => handleFeatureClick('payments')}
            >
              View Payments
            </button>
          </div>
        </div>

        <div className="card">
          <h2>💬 Feedback</h2>
          <p>Share your feedback and suggestions with us</p>
          <div style={{ marginTop: '1rem' }}>
            <button 
              className="btn btn-primary" 
              onClick={() => handleFeatureClick('feedback')}
            >
              Give Feedback
            </button>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h2>📊 Recent Activity</h2>
        <div className="activity-list">
          <div style={{
            padding: '2rem',
            textAlign: 'center',
            color: '#6c757d'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem', opacity: 0.5 }}>📊</div>
            <h4 style={{ marginBottom: '0.5rem' }}>No Recent Activity</h4>
            <p style={{ margin: 0 }}>Your recent activities will appear here</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
