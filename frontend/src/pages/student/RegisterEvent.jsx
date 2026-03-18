import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI, studentAPI } from '../../services/api';

const RegisterEvent = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [eventId]);

  const fetchEvent = async () => {
    try {
      const response = await eventAPI.getEventById(eventId);
      setEvent(response.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      alert('Event not found');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setRegistering(true);
    try {
      await studentAPI.registerForEvent(eventId);
      alert('Successfully registered for the event!');
      navigate('/student/my-events');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to register for event');
    } finally {
      setRegistering(false);
    }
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
      <div style={styles.card}>
        <div style={styles.header}>
          <button onClick={() => navigate(-1)} style={styles.backButton}>
            ← Back
          </button>
          <span style={styles.category}>{event.category}</span>
        </div>

        <h1 style={styles.title}>{event.title}</h1>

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

        {event.image && (
          <div style={styles.imageContainer}>
            <img src={event.image} alt={event.title} style={styles.image} />
          </div>
        )}

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>About this Event</h2>
          <p style={styles.description}>{event.description}</p>
        </div>

        <div style={styles.availabilitySection}>
          {isEventFull ? (
            <div style={styles.fullBadge}>
              ❌ Event is Full
            </div>
          ) : (
            <div style={styles.availableBadge}>
              ✓ {seatsAvailable} Seats Available
            </div>
          )}
        </div>

        <div style={styles.actionSection}>
          {event.status === 'cancelled' ? (
            <div style={styles.cancelledMessage}>
              This event has been cancelled
            </div>
          ) : event.status === 'completed' ? (
            <div style={styles.completedMessage}>
              This event has been completed
            </div>
          ) : isEventFull ? (
            <button style={styles.disabledButton} disabled>
              Event is Full
            </button>
          ) : (
            <button
              onClick={handleRegister}
              style={styles.registerButton}
              disabled={registering}
            >
              {registering ? 'Registering...' : 'Register for This Event'}
            </button>
          )}
        </div>

        <div style={styles.noteSection}>
          <h3 style={styles.noteTitle}>📌 Important Notes:</h3>
          <ul style={styles.noteList}>
            <li>Please arrive 15 minutes before the event starts</li>
            <li>Bring your student ID card for verification</li>
            <li>You can cancel your registration from the "My Events" section</li>
            <li>Attendance will be marked during the event</li>
          </ul>
        </div>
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
  backButton: {
    backgroundColor: 'transparent',
    color: '#3498db',
    border: '1px solid #3498db',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  category: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    fontSize: '0.875rem',
    fontWeight: '600',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '2rem',
    lineHeight: '1.2',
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
  imageContainer: {
    marginBottom: '2rem',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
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
  availableBadge: {
    display: 'inline-block',
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    border: '2px solid #c3e6cb',
  },
  fullBadge: {
    display: 'inline-block',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
    border: '2px solid #f5c6cb',
  },
  actionSection: {
    marginBottom: '2rem',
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
  disabledButton: {
    width: '100%',
    backgroundColor: '#95a5a6',
    color: 'white',
    padding: '1rem',
    border: 'none',
    borderRadius: '8px',
    cursor: 'not-allowed',
    fontSize: '1.2rem',
    fontWeight: '600',
  },
  cancelledMessage: {
    textAlign: 'center',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '1rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  completedMessage: {
    textAlign: 'center',
    backgroundColor: '#d1ecf1',
    color: '#0c5460',
    padding: '1rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  noteSection: {
    backgroundColor: '#fff3cd',
    padding: '1.5rem',
    borderRadius: '8px',
    border: '1px solid #ffeaa7',
  },
  noteTitle: {
    fontSize: '1.1rem',
    color: '#856404',
    marginBottom: '1rem',
  },
  noteList: {
    color: '#856404',
    paddingLeft: '1.5rem',
    lineHeight: '2',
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

export default RegisterEvent;