import { useNavigate } from 'react-router-dom';
import { studentAPI } from '../services/api';

const EventCard = ({ event, onUpdate }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleRegister = async (e) => {
    e.stopPropagation();
    
    if (!user._id) {
      alert('Please login to register for events');
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      alert('Only students can register for events');
      return;
    }

    if (event.currentParticipants >= event.maxParticipants) {
      alert('Event is full');
      return;
    }

    if (event.status !== 'upcoming') {
      alert('Registration is only available for upcoming events');
      return;
    }

    try {
      await studentAPI.registerForEvent(event._id);
      alert('Successfully registered for the event!');
      if (onUpdate) {
        onUpdate();
      } else {
        window.location.reload();
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to register';
      alert(errorMsg);
    }
  };

  const handleCardClick = () => {
    // You can enable this when EventDetail page is working
    // navigate(`/events/${event._id}`);
  };

  const isEventFull = event.currentParticipants >= event.maxParticipants;
  const canRegister = user.role === 'student' && event.status === 'upcoming' && !isEventFull;

  return (
    <div style={styles.card} onClick={handleCardClick}>
      <div style={styles.cardHeader}>
        <div style={styles.category}>{event.category}</div>
        <span style={{
          ...styles.status,
          backgroundColor: event.status === 'upcoming' ? '#27ae60' : 
                          event.status === 'ongoing' ? '#f39c12' : '#95a5a6'
        }}>
          {event.status}
        </span>
      </div>

      <h3 style={styles.title}>{event.title}</h3>
      <p style={styles.description}>
        {event.description.substring(0, 100)}...
      </p>
      
      <div style={styles.details}>
        <div style={styles.detailItem}>
          <span style={styles.icon}>📅</span>
          <strong>Date:</strong> {formatDate(event.date)}
        </div>
        <div style={styles.detailItem}>
          <span style={styles.icon}>🕒</span>
          <strong>Time:</strong> {event.time}
        </div>
        <div style={styles.detailItem}>
          <span style={styles.icon}>📍</span>
          <strong>Venue:</strong> {event.venue}
        </div>
        <div style={styles.detailItem}>
          <span style={styles.icon}>👨‍🏫</span>
          <strong>Organizer:</strong> {event.organizerName}
        </div>
      </div>

      <div style={styles.footer}>
        <span style={styles.participants}>
          <span style={styles.icon}>👥</span>
          {event.currentParticipants}/{event.maxParticipants} Registered
        </span>
        {isEventFull && (
          <span style={styles.fullBadge}>FULL</span>
        )}
      </div>

      {/* Register Button - Shows for students on upcoming events */}
      {canRegister && (
        <button 
          onClick={handleRegister} 
          style={styles.registerButton}
        >
          ✓ Register Now
        </button>
      )}

      {/* Show login prompt for non-logged in users */}
      {!user._id && event.status === 'upcoming' && !isEventFull && (
        <button 
          onClick={(e) => {
            e.stopPropagation();
            navigate('/login');
          }} 
          style={styles.loginButton}
        >
          Login to Register
        </button>
      )}

      {/* Show message for full events */}
      {isEventFull && event.status === 'upcoming' && (
        <button 
          style={styles.fullButton}
          disabled
        >
          Event Full
        </button>
      )}

      {/* Show message for non-students */}
      {user._id && user.role !== 'student' && event.status === 'upcoming' && (
        <div style={styles.infoMessage}>
          Only students can register
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  category: {
    display: 'inline-block',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.875rem',
  },
  title: {
    fontSize: '1.5rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  description: {
    color: '#7f8c8d',
    marginBottom: '1rem',
    lineHeight: '1.6',
  },
  details: {
    marginBottom: '1rem',
  },
  detailItem: {
    color: '#34495e',
    marginBottom: '0.5rem',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  icon: {
    fontSize: '1rem',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #ecf0f1',
    marginBottom: '1rem',
  },
  participants: {
    color: '#7f8c8d',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: '600',
  },
  status: {
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  fullBadge: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  },
  registerButton: {
    width: '100%',
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '0.75rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '0.5rem',
    transition: 'background-color 0.2s',
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.75rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '0.5rem',
  },
  fullButton: {
    width: '100%',
    backgroundColor: '#95a5a6',
    color: 'white',
    padding: '0.75rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'not-allowed',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '0.5rem',
    opacity: 0.7,
  },
  infoMessage: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontSize: '0.875rem',
    marginTop: '0.5rem',
    padding: '0.5rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px',
  },
};

export default EventCard;
