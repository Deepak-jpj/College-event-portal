import { useState, useEffect } from 'react';
import { studentAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const MyEvents = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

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

  const formatTime = (timeString) => {
    return timeString;
  };

  const filteredRegistrations = filter === 'all'
    ? registrations
    : registrations.filter(reg => reg.status === filter);

  const upcomingEvents = registrations.filter(reg => 
    reg.event.status === 'upcoming' && reg.status === 'registered'
  );
  const attendedEvents = registrations.filter(reg => reg.status === 'attended');

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>My Events</h1>
        <button onClick={() => navigate('/events')} style={styles.browseButton}>
          Browse More Events
        </button>
      </div>

      {/* Statistics Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>{registrations.length}</h3>
          <p style={styles.statLabel}>Total Registrations</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>{upcomingEvents.length}</h3>
          <p style={styles.statLabel}>Upcoming Events</p>
        </div>
        <div style={styles.statCard}>
          <h3 style={styles.statNumber}>{attendedEvents.length}</h3>
          <p style={styles.statLabel}>Attended Events</p>
        </div>
      </div>

      {/* Filter Section */}
      <div style={styles.filterSection}>
        <h2 style={styles.sectionTitle}>My Registered Events</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Events</option>
          <option value="registered">Registered</option>
          <option value="attended">Attended</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading your events...</div>
      ) : filteredRegistrations.length === 0 ? (
        <div style={styles.noData}>
          <h3>No events found</h3>
          <p>You haven't registered for any events yet.</p>
          <button onClick={() => navigate('/events')} style={styles.browseButton}>
            Browse Events
          </button>
        </div>
      ) : (
        <div style={styles.eventsGrid}>
          {filteredRegistrations.map((registration) => (
            <div key={registration._id} style={styles.eventCard}>
              <div style={styles.eventHeader}>
                <div style={styles.category}>{registration.event.category}</div>
                <span style={{
                  ...styles.statusBadge,
                  backgroundColor: 
                    registration.status === 'registered' ? '#27ae60' :
                    registration.status === 'attended' ? '#3498db' : '#95a5a6'
                }}>
                  {registration.status}
                </span>
              </div>

              <h3 style={styles.eventTitle}>{registration.event.title}</h3>
              <p style={styles.eventDescription}>
                {registration.event.description.substring(0, 120)}...
              </p>

              <div style={styles.eventDetails}>
                <div style={styles.detailItem}>
                  <strong>📅 Date:</strong> {formatDate(registration.event.date)}
                </div>
                <div style={styles.detailItem}>
                  <strong>🕒 Time:</strong> {formatTime(registration.event.time)}
                </div>
                <div style={styles.detailItem}>
                  <strong>📍 Venue:</strong> {registration.event.venue}
                </div>
                <div style={styles.detailItem}>
                  <strong>👨‍🏫 Organizer:</strong> {registration.event.organizerName}
                </div>
                <div style={styles.detailItem}>
                  <strong>📋 Registered on:</strong> {formatDate(registration.registrationDate)}
                </div>
              </div>

              <div style={styles.cardFooter}>
                {registration.status === 'registered' && (
                  <button
                    onClick={() => handleCancelRegistration(registration._id)}
                    style={styles.cancelButton}
                  >
                    Cancel Registration
                  </button>
                )}
                {registration.status === 'attended' && (
                  <div style={styles.attendedBadge}>✓ Attended</div>
                )}
              </div>
            </div>
          ))}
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
  browseButton: {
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
  filterSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  sectionTitle: {
    fontSize: '1.75rem',
    color: '#2c3e50',
  },
  select: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: 'white',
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
  eventsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '1.5rem',
  },
  eventCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  eventHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  category: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.875rem',
  },
  statusBadge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    textTransform: 'capitalize',
  },
  eventTitle: {
    fontSize: '1.5rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  eventDescription: {
    color: '#7f8c8d',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  eventDetails: {
    marginBottom: '1rem',
  },
  detailItem: {
    color: '#34495e',
    marginBottom: '0.5rem',
    fontSize: '0.9rem',
  },
  cardFooter: {
    paddingTop: '1rem',
    borderTop: '1px solid #ecf0f1',
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    width: '100%',
  },
  attendedBadge: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '0.5rem',
    borderRadius: '4px',
    textAlign: 'center',
    fontWeight: 'bold',
  },
};

export default MyEvents;