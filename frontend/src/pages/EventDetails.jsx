import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI } from '../services/api';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventAPI.getEventById(id);
      setEvent(response.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      alert('Event not found');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    if (!user._id) {
      alert('Please login to register for events');
      navigate('/login');
      return;
    }
    
    if (user.role !== 'student') {
      alert('Only students can register for events');
      return;
    }

    navigate(`/student/register-event/${id}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div style={styles.loading}>Loading event details...</div>;
  }

  if (!event) {
    return <div style={styles.error}>Event not found</div>;
  }

  const isEventFull = event.currentParticipants >= event.maxParticipants;
  const seatsAvailable = event.maxParticipants - event.currentParticipants;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.backButton}>
        ← Back
      </button>

      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.category}>{event.category}</span>
          <span style={{
            ...styles.statusBadge,
            backgroundColor: 
              event.status === 'upcoming' ? '#27ae60' :
              event.status === 'ongoing' ? '#f39c12' :
              event.status === 'completed' ? '#3498db' : '#95a5a6'
          }}>
            {event.status}
          </span>
        </div>

        <h1 style={styles.title}>{event.title}</h1>

        {event.image && (
          <div style={styles.imageContainer}>
            <img src={event.image} alt={event.title} style={styles.image} />
          </div>
        )}

        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <div style={styles.icon}>📅</div>
            <div>
              <div style={styles.infoLabel}>Date</div>
              <div style={styles.infoValue}>{formatDate(event.date)}</div>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.icon}>🕒</div>
            <div>
              <div style={styles.infoLabel}>Time</div>
              <div style={styles.infoValue}>{event.time}</div>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.icon}>📍</div>
            <div>
              <div style={styles.infoLabel}>Venue</div>
              <div style={styles.infoValue}>{event.venue}</div>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.icon}>👨‍🏫</div>
            <div>
              <div style={styles.infoLabel}>Organizer</div>
              <div style={styles.infoValue}>{event.organizerName}</div>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.icon}>🏢</div>
            <div>
              <div style={styles.infoLabel}>Department</div>
              <div style={styles.infoValue}>{event.department}</div>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.icon}>👥</div>
            <div>
              <div style={styles.infoLabel}>Capacity</div>
              <div style={styles.infoValue}>
                {event.currentParticipants} / {event.maxParticipants}
              </div>
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>About this Event</h2>
          <p style={styles.description}>{event.description}</p>
        </div>

        <div style={styles.availabilitySection}>
          {isEventFull ? (
            <div style={styles.fullMessage}>
              ❌ This event is currently full
            </div>
          ) : (
            <div style={styles.availableMessage}>
              ✓ {seatsAvailable} seat{seatsAvailable !== 1 ? 's' : ''} available
            </div>
          )}
        </div>

        {user.role === 'student' && event.status === 'upcoming' && !isEventFull && (
          <button onClick={handleRegister} style={styles.registerButton}>
            Register for This Event
          </button>
        )}

        {!user._id && event.status === 'upcoming' && !isEventFull && (
          <button onClick={() => navigate('/login')} style={styles.loginButton}>
            Login to Register
          </button>
        )}

        {(event.status === 'completed' || event.status === 'cancelled') && (
          <div style={styles.infoMessage}>
            This event is no longer accepting registrations
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
  },
  backButton: {
    backgroundColor: 'transparent',
    color: '#3498db',
    border: '1px solid #3498db',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginBottom: '1.5rem',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  category: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    fontSize: '0.875rem',
    fontWeight: '600',
  },
  statusBadge: {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '2rem',
    lineHeight: '1.2',
  },
  imageContainer: {
    marginBottom: '2rem',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '350px',
    objectFit: 'cover',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  infoCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #e9ecef',
  },
  icon: {
    fontSize: '2rem',
  },
  infoLabel: {
    fontSize: '0.875rem',
    color: '#7f8c8d',
    marginBottom: '0.25rem',
  },
  infoValue: {
    fontSize: '1rem',
    color: '#2c3e50',
    fontWeight: '600',
  },
  section: {
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#34495e',
  },
  availabilitySection: {
    marginBottom: '2rem',
    textAlign: 'center',
  },
  availableMessage: {
    display: 'inline-block',
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    border: '2px solid #c3e6cb',
  },
  fullMessage: {
    display: 'inline-block',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    border: '2px solid #f5c6cb',
  },
  registerButton: {
    width: '100%',
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '1rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '1rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
  infoMessage: {
    textAlign: 'center',
    backgroundColor: '#d1ecf1',
    color: '#0c5460',
    padding: '1rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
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

export default EventDetail;