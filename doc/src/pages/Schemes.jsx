import React, { useState } from 'react'
import '../styles/Pages.css'

const Schemes = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const schemes = [
    {
      id: 1,
      title: "Pradhan Mantri Jan Dhan Yojana",
      category: "financial",
      description: "Financial inclusion scheme providing bank accounts to all households",
      eligibility: "Indian citizens above 10 years",
      benefits: "Zero balance account, RuPay debit card, accident insurance",
      status: "Active",
      applyLink: "/apply/pmjdy"
    },
    {
      id: 2,
      title: "Ayushman Bharat",
      category: "health",
      description: "Health insurance scheme providing coverage up to ₹5 lakh",
      eligibility: "Families as per SECC database",
      benefits: "Free treatment, cashless transactions, pan-India portability",
      status: "Active",
      applyLink: "/apply/ayushman"
    },
    {
      id: 3,
      title: "PM Kisan Samman Nidhi",
      category: "agriculture",
      description: "Income support to farmer families",
      eligibility: "Small and marginal farmers",
      benefits: "₹6000 per year in three installments",
      status: "Active",
      applyLink: "/apply/pmkisan"
    },
    {
      id: 4,
      title: "Beti Bachao Beti Padhao",
      category: "education",
      description: "Scheme for girl child welfare and education",
      eligibility: "Girl children and their families",
      benefits: "Educational support, awareness programs",
      status: "Active",
      applyLink: "/apply/bbbp"
    },
    {
      id: 5,
      title: "Pradhan Mantri Awas Yojana",
      category: "housing",
      description: "Housing for all by 2022",
      eligibility: "Economically weaker sections, LIG, MIG",
      benefits: "Subsidized housing loans, direct assistance",
      status: "Active",
      applyLink: "/apply/pmay"
    },
    {
      id: 6,
      title: "National Scholarship Portal",
      category: "education",
      description: "Scholarships for students from various backgrounds",
      eligibility: "Students from SC/ST/OBC/Minority communities",
      benefits: "Financial assistance for education",
      status: "Active",
      applyLink: "/apply/nsp"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Schemes', icon: '📋' },
    { id: 'financial', name: 'Financial', icon: '💰' },
    { id: 'health', name: 'Health', icon: '🏥' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'agriculture', name: 'Agriculture', icon: '🌾' },
    { id: 'housing', name: 'Housing', icon: '🏠' }
  ];

  const filteredSchemes = schemes.filter(scheme => {
    const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
    const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleApply = (scheme) => {
    alert(`Redirecting to application for: ${scheme.title}`);
    // In real implementation, navigate to application form
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🏛️ Government Schemes</h1>
        <p>Explore and apply for various government welfare schemes</p>
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search schemes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="category-filters">
          {categories.map(category => (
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
      </div>

      <div className="schemes-grid">
        {filteredSchemes.map(scheme => (
          <div key={scheme.id} className="scheme-card">
            <div className="scheme-header">
              <h3>{scheme.title}</h3>
              <span className={`status-badge ${scheme.status.toLowerCase()}`}>
                {scheme.status}
              </span>
            </div>
            
            <p className="scheme-description">{scheme.description}</p>
            
            <div className="scheme-details">
              <div className="detail-item">
                <strong>Eligibility:</strong>
                <span>{scheme.eligibility}</span>
              </div>
              <div className="detail-item">
                <strong>Benefits:</strong>
                <span>{scheme.benefits}</span>
              </div>
            </div>

            <div className="scheme-actions">
              <button 
                className="btn-primary"
                onClick={() => handleApply(scheme)}
              >
                Apply Now
              </button>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="no-results">
          <h3>No schemes found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default Schemes
