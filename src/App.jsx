import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Login from './pages/auth/Login';
import Dashboard from './pages/systemowner/Dashboard';
import Companies from './pages/systemowner/Companies';
import MainLayout from './components/layout/MainLayout';
import Assignments from './pages/systemowner/Assignments';
import ConsultantDashboard from './pages/consultant/Dashboard';
import ClientDashboard from './pages/client/Dashboard';
import Projects from './pages/systemowner/Projects';
import Users from './pages/systemowner/Users';
import Announcements from './pages/systemowner/Announcements';
import Settings from './pages/common/Settings';
import Reports from './pages/client/Reports';
import Tasks from './pages/consultant/Tasks';
import MyProjects from './pages/consultant/MyProjects';
//hello
function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  // Check if user is logged in on component mount
  React.useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            currentUser ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                {currentUser.role === 'consultant' ? (
                  <ConsultantDashboard />
                ) : currentUser.role === 'client' ? (
                  <ClientDashboard />
                ) : (
                  <Dashboard />
                )}
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        {/* Placeholder routes - we'll add these pages later */}
        <Route
          path="/companies"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Companies />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/assignments"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Assignments />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/projects"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                {currentUser.role === 'consultant' ? (
                  <MyProjects />
                ) : (
                  <Projects />
                )}
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        // replace the /users route:
        <Route
          path="/users"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Users />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/consultants"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <div style={{ padding: '20px' }}>
                  <h1>Consultants Page</h1>
                  <p>Coming soon...</p>
                </div>
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        // replace the /announcements route:
        <Route
          path="/announcements"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Announcements currentUser={currentUser} />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/tasks"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Tasks />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        // Reports route (client):
        <Route
          path="/reports"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Reports />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        // Settings route (all roles):
        <Route
          path="/settings"
          element={
            currentUser ? (
              <MainLayout
                userRole={currentUser.role}
                userName={currentUser.name}
                onLogout={handleLogout}
              >
                <Settings currentUser={currentUser} />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
