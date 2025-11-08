import React, { useState } from 'react';

const Profile = () => {
  const [profileData, setProfileData] = useState({
    name: 'Monika',
    email: '',
    phone: '',
    aadhaar: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    category: '',
    occupation: '',
    income: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({...profileData});

  const handleSave = () => {
    setProfileData({...editData});
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditData({...profileData});
    setIsEditing(false);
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
          👤 Profile Management
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
          {/* Profile Picture & Quick Stats */}
          <div>
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0',
              textAlign: 'center',
              marginBottom: '2rem'
            }}>
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem',
                color: 'white'
              }}>
                👤
              </div>
              <h3 style={{ color: '#1e293b', margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: '700' }}>
                {profileData.name}
              </h3>
              <p style={{ color: '#64748b', margin: '0 0 1rem 0' }}>{profileData.occupation}</p>
              <button style={{
                background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}>
                📷 Change Photo
              </button>
            </div>

            {/* Quick Stats */}
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '1.5rem',
              border: '2px solid #e2e8f0'
            }}>
              <h4 style={{ color: '#1e293b', margin: '0 0 1rem 0', fontSize: '1.2rem', fontWeight: '600' }}>
                Account Status
              </h4>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b' }}>Profile Complete</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>95%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b' }}>Documents Verified</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>✅ Yes</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#64748b' }}>Account Type</span>
                  <span style={{ color: '#6366f1', fontWeight: '600' }}>Individual</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div>
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '16px',
              padding: '2rem',
              border: '2px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ color: '#1e293b', margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>
                  Personal Information
                </h3>
                {!isEditing ? (
                  <button 
                    onClick={() => setIsEditing(true)}
                    style={{
                      background: 'linear-gradient(45deg, #10b981, #059669)',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    ✏️ Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={handleSave}
                      style={{
                        background: 'linear-gradient(45deg, #10b981, #059669)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                    >
                      💾 Save
                    </button>
                    <button 
                      onClick={handleCancel}
                      style={{
                        background: 'linear-gradient(45deg, #6b7280, #4b5563)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                    >
                      ❌ Cancel
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Full Name
                  </label>
                  {isEditing ? (
                    <input 
                      type="text"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.name}
                      onChange={(e) => setEditData({...editData, name: e.target.value})}
                    />
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.name}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Email Address
                  </label>
                  {isEditing ? (
                    <input 
                      type="email"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.email}
                      onChange={(e) => setEditData({...editData, email: e.target.value})}
                    />
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.email}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input 
                      type="tel"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.phone}
                      onChange={(e) => setEditData({...editData, phone: e.target.value})}
                    />
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.phone}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Aadhaar Number
                  </label>
                  <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                    {profileData.aadhaar} 🔒
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Date of Birth
                  </label>
                  {isEditing ? (
                    <input 
                      type="date"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.dateOfBirth}
                      onChange={(e) => setEditData({...editData, dateOfBirth: e.target.value})}
                    />
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.dateOfBirth}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Gender
                  </label>
                  {isEditing ? (
                    <select 
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.gender}
                      onChange={(e) => setEditData({...editData, gender: e.target.value})}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.gender}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Category
                  </label>
                  {isEditing ? (
                    <select 
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.category}
                      onChange={(e) => setEditData({...editData, category: e.target.value})}
                    >
                      <option>General</option>
                      <option>OBC</option>
                      <option>SC</option>
                      <option>ST</option>
                      <option>EWS</option>
                    </select>
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.category}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Occupation
                  </label>
                  {isEditing ? (
                    <input 
                      type="text"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem'
                      }}
                      value={editData.occupation}
                      onChange={(e) => setEditData({...editData, occupation: e.target.value})}
                    />
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.occupation}
                    </div>
                  )}
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#2c3e50', fontWeight: '600' }}>
                    Address
                  </label>
                  {isEditing ? (
                    <textarea 
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: '2px solid #e0e0e0',
                        fontSize: '1rem',
                        minHeight: '80px',
                        resize: 'vertical',
                        fontFamily: 'inherit'
                      }}
                      value={editData.address}
                      onChange={(e) => setEditData({...editData, address: e.target.value})}
                    />
                  ) : (
                    <div style={{ padding: '0.75rem', background: '#f8fafc', borderRadius: '8px', color: '#1e293b' }}>
                      {profileData.address}
                    </div>
                  )}
                </div>
              </div>

              {!isEditing && (
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'center' }}>
                  <button style={{
                    background: 'linear-gradient(45deg, #6366f1, #8b5cf6)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}>
                    🔒 Change Password
                  </button>
                  <button style={{
                    background: 'linear-gradient(45deg, #f59e0b, #d97706)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}>
                    📱 Two-Factor Auth
                  </button>
                  <button style={{
                    background: 'linear-gradient(45deg, #ef4444, #dc2626)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}>
                    🗑️ Delete Account
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
