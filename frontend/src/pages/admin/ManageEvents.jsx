import { useState, useEffect } from 'react';
import { eventAPI } from '../../services/api';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventAPI.getAllEvents();
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventAPI.deleteEvent(eventId);
        alert('Event deleted successfully');
        fetchEvents();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete event');
      }
    }
  };

  const handleUpdateStatus = async (eventId, newStatus) => {
    try {
      await eventAPI.updateEvent(eventId, { status: newStatus });
      alert('Event status updated successfully');
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.status === filter);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Manage Events</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Status</option>
          <option value="upcoming">Upcoming</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div style={styles.stats}>
        <div style={styles.statBox}>
          <h3>{events.length}</h3>
          <p>Total Events</p>
        </div>
        <div style={styles.statBox}>
          <h3>{events.filter(e => e.status === 'upcoming').length}</h3>
          <p>Upcoming</p>
        </div>
        <div style={styles.statBox}>
          <h3>{events.filter(e => e.status === 'ongoing').length}</h3>
          <p>Ongoing</p>
        </div>
        <div style={styles.statBox}>
          <h3>{events.filter(e => e.status === 'completed').length}</h3>
          <p>Completed</p>
        </div>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading events...</div>
      ) : filteredEvents.length === 0 ? (
        <div style={styles.noData}>No events found</div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Title</th>
                <th style={styles.th}>Organizer</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Registrations</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event._id} style={styles.tr}>
                  <td style={styles.td}>{event.title}</td>
                  <td style={styles.td}>{event.organizerName}</td>
                  <td style={styles.td}>{formatDate(event.date)}</td>
                  <td style={styles.td}>{event.category}</td>
                  <td style={styles.td}>
                    {event.currentParticipants}/{event.maxParticipants}
                  </td>
                  <td style={styles.td}>
                    <select
                      value={event.status}
                      onChange={(e) => handleUpdateStatus(event._id, e.target.value)}
                      style={{
                        ...styles.statusSelect,
                        backgroundColor: 
                          event.status === 'upcoming' ? '#27ae60' :
                          event.status === 'ongoing' ? '#f39c12' :
                          event.status === 'completed' ? '#3498db' : '#95a5a6'
                      }}
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td style={styles.td}>
                    <button
                      onClick={() => handleDeleteEvent(event._id)}
                      style={styles.deleteButton}
                    >
                      Delete
                    </button>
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
  select: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: 'white',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  statBox: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    padding: '3rem',
  },
  noData: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    padding: '3rem',
    backgroundColor: 'white',
    borderRadius: '8px',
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
  statusSelect: {
    padding: '0.5rem',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    cursor: 'pointer',
    fontWeight: '500',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem',
  },
};

export default ManageEvents;