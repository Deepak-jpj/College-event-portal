import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './utils/ProtectedRoute';


// Pages
import Home from './pages/Home';
import Events from './pages/Events';
// import EventDetail from './pages/EventDetail'; // COMMENTED OUT FOR NOW
import Profile from './pages/Profile';
import Login from './components/Login';
import RegisterForm from './components/RegisterForm';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import MyEvents from './pages/student/MyEvents';
import RegisterEvent from './pages/student/RegisterEvent';

// Faculty Pages
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import CreateEvent from './pages/faculty/CreateEvent';
import ManageMyEvents from './pages/faculty/ManageMyEvents';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageEvents from './pages/admin/ManageEvents';
import Reports from './pages/admin/Reports';

function App() {
  return (
    <Router>
      <div style={styles.app}>
        <Navbar />
        <main style={styles.main}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            {/* <Route path="/events/:id" element={<EventDetail />} /> */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterForm />} />

            {/* Rest of your routes... */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/my-events"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <MyEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/register-event/:eventId"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <RegisterEvent />
                </ProtectedRoute>
              }
            />

            <Route
              path="/faculty/dashboard"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <FacultyDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/faculty/create-event"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/faculty/event/:eventId/registrations"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <ManageMyEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/faculty/edit-event/:eventId"
              element={
                <ProtectedRoute allowedRoles={['faculty']}>
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
          

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/events"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Reports />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <footer style={styles.footer}>
          <p>© 2025 DR.AIT Event Portal. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#ecf0f1',
  },
  main: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#2c3e50',
    color: 'white',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: 'auto',
  },
};

export default App;