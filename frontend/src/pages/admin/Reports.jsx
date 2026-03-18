import { useState, useEffect } from 'react';
import { adminAPI, eventAPI } from '../../services/api';

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState('overview');

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [statsRes, eventsRes, regsRes] = await Promise.all([
        adminAPI.getDashboardStats(),
        eventAPI.getAllEvents(),
        adminAPI.getAllRegistrations()
      ]);
      
      setStats(statsRes.data);
      setEvents(eventsRes.data);
      setRegistrations(regsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = () => {
    alert('PDF generation feature would be implemented here using libraries like jsPDF or html2pdf');
  };

  const exportToCSV = () => {
    let csvContent = '';
    
    if (reportType === 'events') {
      csvContent = 'Title,Organizer,Date,Category,Registrations,Status\n';
      events.forEach(event => {
        csvContent += `"${event.title}","${event.organizerName}","${new Date(event.date).toLocaleDateString()}","${event.category}","${event.currentParticipants}/${event.maxParticipants}","${event.status}"\n`;
      });
    } else if (reportType === 'registrations') {
      csvContent = 'Student Name,Email,Event,Date,Status\n';
      registrations.forEach(reg => {
        csvContent += `"${reg.studentName}","${reg.studentEmail}","${reg.event?.title || 'N/A'}","${new Date(reg.registrationDate).toLocaleDateString()}","${reg.status}"\n`;
      });
    }

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType}_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const getCategoryStats = () => {
    const categoryCount = {};
    events.forEach(event => {
      categoryCount[event.category] = (categoryCount[event.category] || 0) + 1;
    });
    return categoryCount;
  };

  const getMonthlyStats = () => {
    const monthlyCount = {};
    events.forEach(event => {
      const month = new Date(event.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      monthlyCount[month] = (monthlyCount[month] || 0) + 1;
    });
    return monthlyCount;
  };

  const getTopEvents = () => {
    return [...events]
      .sort((a, b) => b.currentParticipants - a.currentParticipants)
      .slice(0, 5);
  };

  if (loading) {
    return <div style={styles.loading}>Loading reports...</div>;
  }

  const categoryStats = getCategoryStats();
  const monthlyStats = getMonthlyStats();
  const topEvents = getTopEvents();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Reports & Analytics</h1>
        <div style={styles.buttonGroup}>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            style={styles.select}
          >
            <option value="overview">Overview</option>
            <option value="events">Events Report</option>
            <option value="registrations">Registrations Report</option>
          </select>
          <button onClick={exportToCSV} style={styles.exportButton}>
            Export to CSV
          </button>
          <button onClick={generatePDF} style={styles.pdfButton}>
            Generate PDF
          </button>
        </div>
      </div>

      {reportType === 'overview' && (
        <>
          {/* Overview Statistics */}
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats?.totalUsers || 0}</h3>
              <p style={styles.statLabel}>Total Users</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats?.totalStudents || 0}</h3>
              <p style={styles.statLabel}>Students</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats?.totalFaculty || 0}</h3>
              <p style={styles.statLabel}>Faculty</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats?.totalEvents || 0}</h3>
              <p style={styles.statLabel}>Total Events</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats?.upcomingEvents || 0}</h3>
              <p style={styles.statLabel}>Upcoming Events</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats?.totalRegistrations || 0}</h3>
              <p style={styles.statLabel}>Total Registrations</p>
            </div>
          </div>

          {/* Category Distribution */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Events by Category</h2>
            <div style={styles.chartContainer}>
              {Object.entries(categoryStats).map(([category, count]) => (
                <div key={category} style={styles.barItem}>
                  <span style={styles.barLabel}>{category}</span>
                  <div style={styles.barContainer}>
                    <div 
                      style={{
                        ...styles.bar,
                        width: `${(count / events.length) * 100}%`
                      }}
                    />
                    <span style={styles.barValue}>{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Distribution */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Events by Month</h2>
            <div style={styles.chartContainer}>
              {Object.entries(monthlyStats).map(([month, count]) => (
                <div key={month} style={styles.barItem}>
                  <span style={styles.barLabel}>{month}</span>
                  <div style={styles.barContainer}>
                    <div 
                      style={{
                        ...styles.bar,
                        width: `${(count / events.length) * 100}%`,
                        backgroundColor: '#27ae60'
                      }}
                    />
                    <span style={styles.barValue}>{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Events */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Top 5 Events by Registration</h2>
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Rank</th>
                    <th style={styles.th}>Event Title</th>
                    <th style={styles.th}>Organizer</th>
                    <th style={styles.th}>Registrations</th>
                    <th style={styles.th}>Capacity</th>
                  </tr>
                </thead>
                <tbody>
                  {topEvents.map((event, index) => (
                    <tr key={event._id} style={styles.tr}>
                      <td style={styles.td}>#{index + 1}</td>
                      <td style={styles.td}>{event.title}</td>
                      <td style={styles.td}>{event.organizerName}</td>
                      <td style={styles.td}>{event.currentParticipants}</td>
                      <td style={styles.td}>{event.maxParticipants}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {reportType === 'events' && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>All Events Report</h2>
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
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event._id} style={styles.tr}>
                    <td style={styles.td}>{event.title}</td>
                    <td style={styles.td}>{event.organizerName}</td>
                    <td style={styles.td}>
                      {new Date(event.date).toLocaleDateString()}
                    </td>
                    <td style={styles.td}>{event.category}</td>
                    <td style={styles.td}>
                      {event.currentParticipants}/{event.maxParticipants}
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.badge,
                        backgroundColor: 
                          event.status === 'upcoming' ? '#27ae60' :
                          event.status === 'ongoing' ? '#f39c12' : '#95a5a6'
                      }}>
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {reportType === 'registrations' && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>All Registrations Report</h2>
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Student Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Event</th>
                  <th style={styles.th}>Registration Date</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg) => (
                  <tr key={reg._id} style={styles.tr}>
                    <td style={styles.td}>{reg.studentName}</td>
                    <td style={styles.td}>{reg.studentEmail}</td>
                    <td style={styles.td}>{reg.event?.title || 'N/A'}</td>
                    <td style={styles.td}>
                      {new Date(reg.registrationDate).toLocaleDateString()}
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.badge,
                        backgroundColor: 
                          reg.status === 'registered' ? '#27ae60' :
                          reg.status === 'attended' ? '#3498db' : '#95a5a6'
                      }}>
                        {reg.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  select: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: 'white',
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
  pdfButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.25rem',
    color: '#7f8c8d',
    padding: '3rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
  section: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  sectionTitle: {
    fontSize: '1.75rem',
    color: '#2c3e50',
    marginBottom: '1.5rem',
  },
  chartContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  barItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  barLabel: {
    minWidth: '120px',
    fontSize: '0.9rem',
    color: '#2c3e50',
    fontWeight: '500',
  },
  barContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  bar: {
    height: '30px',
    backgroundColor: '#3498db',
    borderRadius: '4px',
    transition: 'width 0.3s ease',
  },
  barValue: {
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    minWidth: '30px',
  },
  tableContainer: {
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
};

export default Reports;