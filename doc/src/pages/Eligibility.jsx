import React, { useState } from 'react';

const Eligibility = () => {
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
          ✅ Eligibility Checker
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          {/* Form Section */}
          <div>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Select Scheme
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
                    value={formData.scheme}
                    onChange={(e) => setFormData({...formData, scheme: e.target.value})}
                  >
                    <option>Scholarship Scheme</option>
                    <option>Housing Scheme</option>
                    <option>Employment Scheme</option>
                    <option>Health Scheme</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Age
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
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    placeholder="Enter your age" 
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Annual Income (₹)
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
                    value={formData.income}
                    onChange={(e) => setFormData({...formData, income: e.target.value})}
                    placeholder="Enter annual income" 
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Category
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option>General</option>
                    <option>OBC</option>
                    <option>SC</option>
                    <option>ST</option>
                    <option>EWS</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Education Level
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
                    value={formData.education}
                    onChange={(e) => setFormData({...formData, education: e.target.value})}
                  >
                    <option>10th Pass</option>
                    <option>12th Pass</option>
                    <option>Graduate</option>
                    <option>Post Graduate</option>
                    <option>Professional</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Employment Status
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: '2px solid #e0e0e0',
                      fontSize: '1rem'
                    }}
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

              <button 
                onClick={checkEligibility}
                style={{
                  background: 'linear-gradient(45deg, #667eea, #764ba2)',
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
                🔍 Check Eligibility
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div>
            {eligibilityResult && (
              <div style={{
                background: eligibilityResult.error ? '#fef2f2' : eligibilityResult.eligible ? '#f0fdf4' : '#fef3c7',
                border: `2px solid ${eligibilityResult.error ? '#fca5a5' : eligibilityResult.eligible ? '#86efac' : '#fcd34d'}`,
                borderRadius: '12px',
                padding: '2rem'
              }}>
                {eligibilityResult.error ? (
                  <div>
                    <h3 style={{ color: '#dc2626', margin: '0 0 1rem 0' }}>❌ Error</h3>
                    <p style={{ color: '#dc2626', margin: 0 }}>{eligibilityResult.error}</p>
                  </div>
                ) : (
                  <div>
                    <h3 style={{ 
                      color: eligibilityResult.eligible ? '#059669' : '#ea580c', 
                      margin: '0 0 1rem 0' 
                    }}>
                      {eligibilityResult.eligible ? '✅ Eligible' : '❌ Not Eligible'}
                    </h3>
                    <p style={{ 
                      color: '#666', 
                      marginBottom: '1.5rem',
                      fontSize: '1.1rem'
                    }}>
                      {eligibilityResult.scheme}
                    </p>

                    {!eligibilityResult.eligible && eligibilityResult.reasons.length > 0 && (
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ color: '#ea580c', margin: '0 0 0.5rem 0' }}>Reasons:</h4>
                        <ul style={{ color: '#666', margin: 0, paddingLeft: '1.5rem' }}>
                          {eligibilityResult.reasons.map((reason, index) => (
                            <li key={index}>{reason}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {eligibilityResult.eligible && eligibilityResult.benefits.length > 0 && (
                      <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ color: '#059669', margin: '0 0 0.5rem 0' }}>Benefits:</h4>
                        <ul style={{ color: '#666', margin: 0, paddingLeft: '1.5rem' }}>
                          {eligibilityResult.benefits.map((benefit, index) => (
                            <li key={index}>{benefit}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {eligibilityResult.eligible && eligibilityResult.nextSteps.length > 0 && (
                      <div>
                        <h4 style={{ color: '#2563eb', margin: '0 0 0.5rem 0' }}>Next Steps:</h4>
                        <ol style={{ color: '#666', margin: 0, paddingLeft: '1.5rem' }}>
                          {eligibilityResult.nextSteps.map((step, index) => (
                            <li key={index}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {eligibilityResult.eligible && (
                      <button 
                        style={{
                          background: 'linear-gradient(45deg, #059669, #047857)',
                          color: 'white',
                          border: 'none',
                          padding: '0.75rem 1.5rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: '600',
                          marginTop: '1.5rem'
                        }}
                      >
                        📝 Apply Now
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eligibility;
