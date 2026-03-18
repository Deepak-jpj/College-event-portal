import { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await studentAPI.getMyRegistrations();
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRegistration = async (registrationId) => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      try {
        await studentAPI.cancelRegistration(registrationId);
        alert('Registration cancelled successfully');
        fetchRegistrations();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to cancel registration');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Student Dashboard</h1>
        <button onClick={() => navigate('/events')} style={styles.button}>
          Browse Events
        </button>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>{registrations.length}</h3>
          <p style={styles.statLabel}>Total Registrations</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>
            {registrations.filter(r => r.status === 'registered').length}
          </h3>
          <p style={styles.statLabel}>Upcoming Events</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>
            {registrations.filter(r => r.status === 'attended').length}
          </h3>
          <p style={styles.statLabel}>Attended Events</p>
        </div>
      </div>

      <h2 style={styles.sectionTitle}>My Registered Events</h2>

      {loading ? (
        <div style={styles.loading}>Loading registrations...</div>
      ) : registrations.length === 0 ? (
        <div style={styles.noData}>
          <p>You haven't registered for any events yet.</p>
          <button onClick={() => navigate('/events')} style={styles.button}>
            Browse Events
          </button>
        </div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Event Title</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Time</th>
                <th style={styles.th}>Venue</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg) => (
                <tr key={reg._id} style={styles.tr}>
                  <td style={styles.td}>{reg.event.title}</td>
                  <td style={styles.td}>{formatDate(reg.event.date)}</td>
                  <td style={styles.td}>{reg.event.time}</td>
                  <td style={styles.td}>{reg.event.venue}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      backgroundColor: reg.status === 'registered' ? '#27ae60' :
                                      reg.status === 'attended' ? '#3498db' : '#95a5a6'
                    }}>
                      {reg.status}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {reg.status === 'registered' && (
                      <button
                        onClick={() => handleCancelRegistration(reg._id)}
                        style={styles.cancelButton}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
  },
  button: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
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
  sectionTitle: {
    fontSize: '1.75rem',
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: '#34495e',
    color: 'white',
    padding: '1rem',
    textAlign: 'left',
    fontWeight: '600',
  },
  tr: {
    borderBottom: '1px solid #ecf0f1',
  },
  td: {
    padding: '1rem',
    color: '#2c3e50',
  },
  badge: {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    textTransform: 'capitalize',
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    padding: '3rem',
  },
  noData: {
    textAlign: 'center',
    padding: '3rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
};

export default StudentDashboard;