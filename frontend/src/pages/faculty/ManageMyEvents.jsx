import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { facultyAPI, eventAPI } from '../../services/api';

const ManageMyEvents = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    if (eventId) {
      fetchEventDetails();
      fetchRegistrations();
    }
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {
      const response = await eventAPI.getEventById(eventId);
      setEvent(response.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      alert('Event not found');
      navigate('/faculty/dashboard');
    }
  };

  const fetchRegistrations = async () => {
    try {
      const response = await facultyAPI.getEventRegistrations(eventId);
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = async (registrationId, status) => {
    try {
      await facultyAPI.markAttendance(registrationId, status);
      alert('Attendance updated successfully');
      fetchRegistrations();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update attendance');
    }
  };

  const handleDeleteEvent = async () => {
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      try {
        await eventAPI.deleteEvent(eventId);
        alert('Event deleted successfully');
        navigate('/faculty/dashboard');
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete event');
      }
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    try {
      await eventAPI.updateEvent(eventId, { status: newStatus });
      alert('Event status updated successfully');
      fetchEventDetails();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update status');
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

  const exportAttendanceCSV = () => {
    let csvContent = 'Name,Email,Department,Roll Number,Status,Registration Date\n';
    
    registrations.forEach(reg => {
      csvContent += `"${reg.student.name}","${reg.student.email}","${reg.student.department}","${reg.student.rollNumber || 'N/A'}","${reg.status}","${new Date(reg.registrationDate).toLocaleDateString()}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.title.replace(/\s+/g, '_')}_attendance_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading) {
    return <div style={styles.loading}>Loading event details...</div>;
  }

  if (!event) {
    return <div style={styles.error}>Event not found</div>;
  }

  const attendedCount = registrations.filter(r => r.status === 'attended').length;
  const registeredCount = registrations.filter(r => r.status === 'registered').length;
  const attendanceRate = registrations.length > 0 
    ? ((attendedCount / registrations.length) * 100).toFixed(1) 
    : 0;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/faculty/dashboard')} style={styles.backButton}>
          ← Back to Dashboard
        </button>
        <div style={styles.headerActions}>
          <button onClick={() => navigate(`/faculty/edit-event/${eventId}`)} style={styles.editButton}>
            Edit Event
          </button>
          <button onClick={handleDeleteEvent} style={styles.deleteButton}>
            Delete Event
          </button>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.eventHeader}>
          <div>
            <h1 style={styles.title}>{event.title}</h1>
            <p style={styles.subtitle}>
              {formatDate(event.date)} at {event.time}
            </p>
          </div>
          <select
            value={event.status}
            onChange={(e) => handleUpdateStatus(e.target.value)}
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
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{registrations.length}</h3>
            <p style={styles.statLabel}>Total Registrations</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{registeredCount}</h3>
            <p style={styles.statLabel}>Pending</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{attendedCount}</h3>
            <p style={styles.statLabel}>Attended</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{attendanceRate}%</h3>
            <p style={styles.statLabel}>Attendance Rate</p>
          </div>
        </div>

        <div style={styles.tabs}>
          <button
            onClick={() => setActiveTab('details')}
            style={{
              ...styles.tab,
              ...(activeTab === 'details' ? styles.activeTab : {})
            }}
          >
            Event Details
          </button>
          <button
            onClick={() => setActiveTab('registrations')}
            style={{
              ...styles.tab,
              ...(activeTab === 'registrations' ? styles.activeTab : {})
            }}
          >
            Registrations ({registrations.length})
          </button>
        </div>

        {activeTab === 'details' && (
          <div style={styles.tabContent}>
            <div style={styles.detailsGrid}>
              <div style={styles.detailItem}>
                <strong>Category:</strong> {event.category}
              </div>
              <div style={styles.detailItem}>
                <strong>Venue:</strong> {event.venue}
              </div>
              <div style={styles.detailItem}>
                <strong>Department:</strong> {event.department}
              </div>
              <div style={styles.detailItem}>
                <strong>Max Participants:</strong> {event.maxParticipants}
              </div>
              <div style={styles.detailItem}>
                <strong>Current Participants:</strong> {event.currentParticipants}
              </div>
              <div style={styles.detailItem}>
                <strong>Available Seats:</strong> {event.maxParticipants - event.currentParticipants}
              </div>
            </div>

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Description</h3>
              <p style={styles.description}>{event.description}</p>
            </div>

            {event.image && (
              <div style={styles.imageContainer}>
                <img src={event.image} alt={event.title} style={styles.image} />
              </div>
            )}
          </div>
        )}

        {activeTab === 'registrations' && (
          <div style={styles.tabContent}>
            <div style={styles.actionsBar}>
              <h3 style={styles.sectionTitle}>Student Registrations</h3>
              <button onClick={exportAttendanceCSV} style={styles.exportButton}>
                Export to CSV
              </button>
            </div>

            {registrations.length === 0 ? (
              <div style={styles.noData}>
                No students have registered for this event yet.
              </div>
            ) : (
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>#</th>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Email</th>
                      <th style={styles.th}>Department</th>
                      <th style={styles.th}>Roll Number</th>
                      <th style={styles.th}>Registered On</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg, index) => (
                      <tr key={reg._id} style={styles.tr}>
                        <td style={styles.td}>{index + 1}</td>
                        <td style={styles.td}>{reg.student.name}</td>
                        <td style={styles.td}>{reg.student.email}</td>
                        <td style={styles.td}>{reg.student.department}</td>
                        <td style={styles.td}>{reg.student.rollNumber || 'N/A'}</td>
                        <td style={styles.td}>
                          {new Date(reg.registrationDate).toLocaleDateString()}
                        </td>
                        <td style={styles.td}>
                          <span style={{
                            ...styles.badge,
                            backgroundColor: 
                              reg.status === 'registered' ? '#f39c12' :
                              reg.status === 'attended' ? '#27ae60' : '#95a5a6'
                          }}>
                            {reg.status}
                          </span>
                        </td>
                        <td style={styles.td}>
                          {reg.status === 'registered' && (
                            <button
                              onClick={() => handleMarkAttendance(reg._id, 'attended')}
                              style={styles.attendButton}
                            >
                              Mark Present
                            </button>
                          )}
                          {reg.status === 'attended' && (
                            <button
                              onClick={() => handleMarkAttendance(reg._id, 'registered')}
                              style={styles.undoButton}
                            >
                              Undo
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
        )}
      </div>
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
  backButton: {
    backgroundColor: 'transparent',
    color: '#3498db',
    border: '1px solid #3498db',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  headerActions: {
    display: 'flex',
    gap: '1rem',
  },
  editButton: {
    backgroundColor: '#f39c12',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  eventHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#7f8c8d',
  },
  statusSelect: {
    padding: '0.75rem 1rem',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: '600',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statCard: {
    backgroundColor: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '8px',
    textAlign: 'center',
    border: '1px solid #e9ecef',
  },
  statNumber: {
    fontSize: '2.5rem',
    color: '#3498db',
    marginBottom: '0.5rem',
  },
  statLabel: {
    color: '#7f8c8d',
    fontSize: '0.9rem',
  },
  tabs: {
    display: 'flex',
    borderBottom: '2px solid #ecf0f1',
    marginBottom: '2rem',
  },
  tab: {
    padding: '1rem 2rem',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    color: '#7f8c8d',
    borderBottom: '3px solid transparent',
    transition: 'all 0.2s',
  },
  activeTab: {
    color: '#3498db',
    borderBottomColor: '#3498db',
    fontWeight: '600',
  },
  tabContent: {
    marginTop: '1rem',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  detailItem: {
    backgroundColor: '#f8f9fa',
    padding: '1rem',
    borderRadius: '6px',
    fontSize: '1rem',
    color: '#2c3e50',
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
  imageContainer: {
    borderRadius: '8px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
  },
  actionsBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  exportButton: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  noData: {
    textAlign: 'center',
    padding: '3rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    color: '#7f8c8d',
    fontSize: '1.1rem',
  },
  tableContainer: {
    overflow: 'auto',
    border: '1px solid #ecf0f1',
    borderRadius: '8px',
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
    fontSize: '0.9rem',
  },
  tr: {
    borderBottom: '1px solid #ecf0f1',
  },
  td: {
    padding: '1rem',
    color: '#2c3e50',
    fontSize: '0.9rem',
  },
  badge: {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    color: 'white',
    fontSize: '0.875rem',
    textTransform: 'capitalize',
    fontWeight: '500',
  },
  attendButton: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem',
  },
  undoButton: {
    backgroundColor: '#95a5a6',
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
  error: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#e74c3c',
    padding: '3rem',
  },
};

export default ManageMyEvents;