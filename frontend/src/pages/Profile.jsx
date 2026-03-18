import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await authAPI.getProfile();
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading profile...</div>;
  }

  if (!user) {
    return <div style={styles.error}>Failed to load profile</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>My Profile</h1>
        
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <label style={styles.label}>Name</label>
            <p style={styles.value}>{user.name}</p>
          </div>

          <div style={styles.infoItem}>
            <label style={styles.label}>Email</label>
            <p style={styles.value}>{user.email}</p>
          </div>

          <div style={styles.infoItem}>
            <label style={styles.label}>Role</label>
            <p style={styles.value}>
              <span style={{
                ...styles.badge,
                backgroundColor: user.role === 'admin' ? '#e74c3c' :
                                user.role === 'faculty' ? '#3498db' : '#27ae60'
              }}>
                {user.role.toUpperCase()}
              </span>
            </p>
          </div>

          <div style={styles.infoItem}>
            <label style={styles.label}>Department</label>
            <p style={styles.value}>{user.department}</p>
          </div>

          {user.rollNumber && (
            <div style={styles.infoItem}>
              <label style={styles.label}>Roll Number</label>
              <p style={styles.value}>{user.rollNumber}</p>
            </div>
          )}

          {user.employeeId && (
            <div style={styles.infoItem}>
              <label style={styles.label}>Employee ID</label>
              <p style={styles.value}>{user.employeeId}</p>
            </div>
          )}

          {user.phone && (
            <div style={styles.infoItem}>
              <label style={styles.label}>Phone</label>
              <p style={styles.value}>{user.phone}</p>
            </div>
          )}

          <div style={styles.infoItem}>
            <label style={styles.label}>Member Since</label>
            <p style={styles.value}>
              {new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  infoItem: {
    padding: '1rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px',
  },
  label: {
    display: 'block',
    color: '#7f8c8d',
    fontSize: '0.875rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    textTransform: 'uppercase',
  },
  value: {
    color: '#2c3e50',
    fontSize: '1.125rem',
    fontWeight: '500',
  },
  badge: {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    fontWeight: 'bold',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    padding: '3rem',
  },
  error: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#e74c3c',
    padding: '3rem',
  },
};

export default Profile;