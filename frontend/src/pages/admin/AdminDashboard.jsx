import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>

      {loading ? (
        <div style={styles.loading}>Loading dashboard...</div>
      ) : (
        <>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>👥</div>
              <h3 style={styles.statNumber}>{stats?.totalUsers || 0}</h3>
              <p style={styles.statLabel}>Total Users</p>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>🎓</div>
              <h3 style={styles.statNumber}>{stats?.totalStudents || 0}</h3>
              <p style={styles.statLabel}>Students</p>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>👨‍🏫</div>
              <h3 style={styles.statNumber}>{stats?.totalFaculty || 0}</h3>
              <p style={styles.statLabel}>Faculty</p>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>📅</div>
              <h3 style={styles.statNumber}>{stats?.totalEvents || 0}</h3>
              <p style={styles.statLabel}>Total Events</p>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>🎪</div>
              <h3 style={styles.statNumber}>{stats?.upcomingEvents || 0}</h3>
              <p style={styles.statLabel}>Upcoming Events</p>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>✅</div>
              <h3 style={styles.statNumber}>{stats?.totalRegistrations || 0}</h3>
              <p style={styles.statLabel}>Total Registrations</p>
            </div>
          </div>

          <div style={styles.quickActions}>
            <h2 style={styles.sectionTitle}>Quick Actions</h2>
            <div style={styles.actionsGrid}>
              <button
                onClick={() => navigate('/admin/users')}
                style={styles.actionButton}
              >
                <span style={styles.actionIcon}>👥</span>
                <span>Manage Users</span>
              </button>

              <button
                onClick={() => navigate('/admin/events')}
                style={styles.actionButton}
              >
                <span style={styles.actionIcon}>📅</span>
                <span>Manage Events</span>
              </button>

              <button
                onClick={() => navigate('/admin/registrations')}
                style={styles.actionButton}
              >
               <span style={styles.actionIcon}>📋</span>
              <span>View Registrations</span>
              </button>

              <button
                onClick={() => navigate('/admin/reports')}
                style={styles.actionButton}
              >
                <span style={styles.actionIcon}>📊</span>
                <span>Generate Reports</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '2rem',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    padding: '3rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statIcon: {
    fontSize: '3rem',
    marginBottom: '0.5rem',
  },
  statNumber: {
    fontSize: '2.5rem',
    color: '#3498db',
    marginBottom: '0.5rem',
  },
  statLabel: {
    color: '#7f8c8d',
    fontSize: '1rem',
  },
  quickActions: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '1.75rem',
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  actionButton: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '1.5rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'transform 0.2s, background-color 0.2s',
  },
  actionIcon: {
    fontSize: '2rem',
  },
};

export default AdminDashboard;