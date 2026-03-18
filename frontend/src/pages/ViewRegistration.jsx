import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { facultyAPI, eventAPI } from '../services/api';

const ViewRegistrations = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (eventId) {
      fetchData();
    }
  }, [eventId]);

  const fetchData = async () => {
    try {
      const [eventRes, regRes] = await Promise.all([
        eventAPI.getEventById(eventId),
        facultyAPI.getEventRegistrations(eventId)
      ]);
      
      setEvent(eventRes.data);
      setRegistrations(regRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = async (registrationId, currentStatus) => {
    const newStatus = currentStatus === 'registered' ? 'attended' : 'registered';
    
    try {
      await facultyAPI.markAttendance(registrationId, newStatus);
      alert(`Marked as ${newStatus}`);
      fetchData(); // Refresh data
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update attendance');
    }
  };

  const exportToCSV = () => {
    let csvContent = 'Name,Email,Department,Roll Number,Status,Registration Date\n';
    
    filteredRegistrations.forEach(reg => {
      csvContent += `"${reg.studentName}","${reg.studentEmail}","${reg.student.department}","${reg.student.rollNumber || 'N/A'}","${reg.status}","${new Date(reg.registrationDate).toLocaleDateString()}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event?.title.replace(/\s+/g, '_')}_registrations.csv`;
    a.click();
  };

  const printList = () => {
    window.print();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredRegistrations = registrations.filter(reg => {
    const matchesFilter = filter === 'all' || reg.status === filter;
    const matchesSearch = 
      reg.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.studentEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (reg.student.rollNumber && reg.student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: registrations.length,
    registered: registrations.filter(r => r.status === 'registered').length,
    attended: registrations.filter(r => r.status === 'attended').length,
    cancelled: registrations.filter(r => r.status === 'cancelled').length,
  };

  if (loading) {
    return <div style={styles.loading}>Loading registrations...</div>;
  }

  if (!event) {
    return <div style={styles.error}>Event not found</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <button onClick={() => navigate(-1)} style={styles.backButton}>
          ← Back
        </button>
        
        <div style={styles.eventInfo}>
          <h1 style={styles.title}>{event.title}</h1>
          <div style={styles.eventMeta}>
            <span>📅 {formatDate(event.date)}</span>
            <span>📍 {event.venue}</span>
            <span>👥 {event.currentParticipants}/{event.maxParticipants}</span>
          </div>
        </div>

        <div style={styles.actions}>
          <button onClick={exportToCSV} style={styles.exportButton}>
            📥 Export CSV
          </button>
          <button onClick={printList} style={styles.printButton}>
            🖨️ Print
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{stats.total}</div>
          <div style={styles.statLabel}>Total Registrations</div>
        </div>
        <div style={{...styles.statCard, ...styles.statRegistered}}>
          <div style={styles.statNumber}>{stats.registered}</div>
          <div style={styles.statLabel}>Pending</div>
        </div>
        <div style={{...styles.statCard, ...styles.statAttended}}>
          <div style={styles.statNumber}>{stats.attended}</div>
          <div style={styles.statLabel}>Attended</div>
        </div>
        <div style={{...styles.statCard, ...styles.statCancelled}}>
          <div style={styles.statNumber}>{stats.cancelled}</div>
          <div style={styles.statLabel}>Cancelled</div>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.filterSection}>
        <input
          type="text"
          placeholder="Search by name, email, or roll number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Status</option>
          <option value="registered">Registered</option>
          <option value="attended">Attended</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Registrations Table */}
      {filteredRegistrations.length === 0 ? (
        <div style={styles.noData}>
          {searchTerm || filter !== 'all' 
            ? 'No registrations match your filters' 
            : 'No registrations yet'}
        </div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>#</th>
                <th style={styles.th}>Student Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Department</th>
                <th style={styles.th}>Roll Number</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>Registered On</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th} className="no-print">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegistrations.map((reg, index) => (
                <tr key={reg._id} style={styles.tr}>
                  <td style={styles.td}>{index + 1}</td>
                  <td style={styles.td}>
                    <strong>{reg.studentName}</strong>
                  </td>
                  <td style={styles.td}>{reg.studentEmail}</td>
                  <td style={styles.td}>{reg.student.department}</td>
                  <td style={styles.td}>{reg.student.rollNumber || 'N/A'}</td>
                  <td style={styles.td}>{reg.student.phone || 'N/A'}</td>
                  <td style={styles.td}>{formatDate(reg.registrationDate)}</td>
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
                  <td style={styles.td} className="no-print">
                    {reg.status !== 'cancelled' && (
                      <button
                        onClick={() => handleMarkAttendance(reg._id, reg.status)}
                        style={{
                          ...styles.actionButton,
                          backgroundColor: reg.status === 'registered' ? '#27ae60' : '#f39c12'
                        }}
                      >
                        {reg.status === 'registered' ? '✓ Mark Present' : '↺ Undo'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Summary Footer */}
      <div style={styles.summary}>
        <div style={styles.summaryItem}>
          <strong>Total Showing:</strong> {filteredRegistrations.length} of {registrations.length}
        </div>
        <div style={styles.summaryItem}>
          <strong>Attendance Rate:</strong> {registrations.length > 0 
            ? ((stats.attended / registrations.length) * 100).toFixed(1) 
            : 0}%
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  headerSection: {
    marginBottom: '2rem',
  },
  backButton: {
    backgroundColor: 'transparent',
    color: '#3498db',
    border: '1px solid #3498db',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginBottom: '1rem',
  },
  eventInfo: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  title: {
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  eventMeta: {
    display: 'flex',
    gap: '2rem',
    color: '#7f8c8d',
    fontSize: '1rem',
    flexWrap: 'wrap',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  exportButton: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
  },
  printButton: {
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
    gap: '1rem',
    marginBottom: '2rem',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  statRegistered: {
    borderLeft: '4px solid #f39c12',
  },
  statAttended: {
    borderLeft: '4px solid #27ae60',
  },
  statCancelled: {
    borderLeft: '4px solid #95a5a6',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  statLabel: {
    color: '#7f8c8d',
    fontSize: '0.9rem',
  },
  filterSection: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  searchInput: {
    flex: 1,
    minWidth: '250px',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  select: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: 'white',
    minWidth: '150px',
  },
  noData: {
    textAlign: 'center',
    padding: '3rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    color: '#7f8c8d',
    fontSize: '1.1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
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
    fontSize: '0.9rem',
    whiteSpace: 'nowrap',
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
  actionButton: {
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  summary: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '2rem',
    padding: '1rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  summaryItem: {
    color: '#2c3e50',
    fontSize: '1rem',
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

export default ViewRegistrations;