import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        {/* College Logo Section */}
        <div style={styles.logoSection}>
          <img 
            src="/images/college-logo.png" 
            alt="College Logo" 
            style={styles.logo}
            onError={(e) => {
              // Fallback if logo image not found
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div style={styles.logoPlaceholder}>
            <div style={styles.placeholderIcon}>🎓</div>
            <div style={styles.collegeName}>Your University</div>
          </div>
        </div>

        <h1 style={styles.heroTitle}>Welcome to University Event Portal</h1>
        <p style={styles.heroText}>
          Discover, organize, and participate in university events all in one place
        </p>
        <div style={styles.buttonGroup}>
          <Link to="/events" style={styles.primaryButton}>
            Browse Events
          </Link>
          <Link to="/register" style={styles.secondaryButton}>
            Get Started
          </Link>
        </div>
      </div>

      <div style={styles.features}>
        <h2 style={styles.sectionTitle}>Features</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎓</div>
            <h3 style={styles.featureTitle}>For Students</h3>
            <p style={styles.featureText}>
              Browse and register for various events including technical, cultural, and sports activities
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>👨‍🏫</div>
            <h3 style={styles.featureTitle}>For Faculty</h3>
            <p style={styles.featureText}>
              Create and manage events, track registrations, and mark attendance easily
            </p>
          </div>

          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⚙️</div>
            <h3 style={styles.featureTitle}>For Admins</h3>
            <p style={styles.featureText}>
              Manage users, monitor all events, and generate comprehensive reports
            </p>
          </div>
        </div>
      </div>

      <div style={styles.statsSection}>
        <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
        <div style={styles.statsGrid}>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>500+</div>
            <div style={styles.statLabel}>Active Students</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>100+</div>
            <div style={styles.statLabel}>Events Organized</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>50+</div>
            <div style={styles.statLabel}>Faculty Members</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>24/7</div>
            <div style={styles.statLabel}>Support Available</div>
          </div>
        </div>
      </div>

      <div style={styles.cta}>
        <h2 style={styles.ctaTitle}>Ready to get started?</h2>
        <p style={styles.ctaText}>Join our community and never miss an event</p>
        <Link to="/register" style={styles.ctaButton}>
          Register Now
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '80vh',
  },
  hero: {
    backgroundColor: '#3498db',
    color: 'white',
    padding: '4rem 2rem',
    textAlign: 'center',
  },
  logoSection: {
    marginBottom: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  logo: {
    maxWidth: '150px',
    height: 'auto',
    marginBottom: '1rem',
    backgroundColor: 'white',
    padding: '1rem',
    borderRadius: '50%',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  },
  logoPlaceholder: {
    display: 'none', // Hidden by default, shows if image fails
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: '1.5rem 2rem',
    borderRadius: '8px',
  },
  placeholderIcon: {
    fontSize: '4rem',
    marginBottom: '0.5rem',
  },
  collegeName: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
  },
  heroTitle: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  heroText: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
    maxWidth: '600px',
    margin: '0 auto 2rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryButton: {
    backgroundColor: 'white',
    color: '#3498db',
    padding: '1rem 2rem',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1rem',
    transition: 'transform 0.2s',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1rem',
    border: '2px solid white',
    transition: 'all 0.2s',
  },
  features: {
    padding: '4rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#2c3e50',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
    transition: 'transform 0.2s',
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  featureTitle: {
    fontSize: '1.5rem',
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  featureText: {
    color: '#7f8c8d',
    lineHeight: '1.6',
  },
  statsSection: {
    backgroundColor: '#34495e',
    color: 'white',
    padding: '4rem 2rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  statItem: {
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    color: '#3498db',
  },
  statLabel: {
    fontSize: '1rem',
    color: '#ecf0f1',
  },
  cta: {
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '4rem 2rem',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  ctaText: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
  },
  ctaButton: {
    backgroundColor: '#27ae60',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1rem',
    display: 'inline-block',
    transition: 'background-color 0.2s',
  },
};

export default Home;