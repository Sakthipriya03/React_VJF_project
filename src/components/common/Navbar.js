import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';

export default function Navbar() {
  const [userRole, setUserRole] = useState(null);
  const [profileInfo, setProfileInfo] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUserRole(localStorage.getItem('userRole'));
    // Listen for storage changes (e.g., login/logout in other tabs)
    const handleStorage = () => setUserRole(localStorage.getItem('userRole'));
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    // Set profile info for dropdown
    if (userRole === 'User' || userRole === 'Admin') {
      const name = localStorage.getItem('loggedInUser');
      const email = localStorage.getItem('userEmail');
      const role = localStorage.getItem('userRole');
      setProfileInfo({ name, email, role });
    } else {
      setProfileInfo(null);
    }
  }, [userRole]);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    setUserRole(null);
    navigate('/'); // Redirect to home page on logout
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark professional-navbar">
      <div className="container">
        {/* Brand: Only clickable if not logged in */}
        {userRole === 'Admin' || userRole === 'User' ? (
          <span className="navbar-brand professional-brand" style={{ cursor: 'default' }}>
            <i className="bi bi-briefcase-fill me-2"></i>JobFair 2025
          </span>
        ) : (
          <Link className="navbar-brand professional-brand" to="/">
            <i className="bi bi-briefcase-fill me-2"></i>JobFair 2025
          </Link>
        )}
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav align-items-center ms-auto">
            {userRole === 'Admin' && (
              <>
                <li className="nav-item">
                  <Link 
                    className={`nav-link professional-nav-link ${location.pathname === '/admin-dashboard' ? 'active' : ''}`} 
                    to="/admin-dashboard"
                  >
                    <i className="bi bi-speedometer2 me-1"></i>Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className={`nav-link professional-nav-link ${location.pathname === '/admin/users' ? 'active' : ''}`} 
                    to="/admin/users"
                  >
                    <i className="bi bi-people me-1"></i>Users
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className={`nav-link professional-nav-link ${location.pathname === '/admin/applications' ? 'active' : ''}`} 
                    to="/admin/applications"
                  >
                    <i className="bi bi-file-earmark-text me-1"></i>Applications
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className={`nav-link professional-nav-link ${location.pathname === '/admin/contacts' ? 'active' : ''}`} 
                    to="/admin/contacts"
                  >
                    <i className="bi bi-envelope me-1"></i>Messages
                  </Link>
                </li>
              </>
            )}
            {userRole === 'User' && (
              <li className="nav-item">
                <Link 
                  className={`nav-link professional-nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`} 
                  to="/dashboard"
                >
                  <i className="bi bi-house me-1"></i>Dashboard
                </Link>
              </li>
            )}
            {(userRole === 'User' || userRole === 'Admin') && (
              <li className="nav-item">
                <Link 
                  className={`nav-link professional-nav-link ${location.pathname === '/companies' ? 'active' : ''}`} 
                  to="/companies"
                >
                  <i className="bi bi-building me-1"></i>Companies
                </Link>
              </li>
            )}
            {userRole === 'User' && (
              <li className="nav-item">
                <Link 
                  className={`nav-link professional-nav-link ${location.pathname === '/applied-jobs' ? 'active' : ''}`} 
                  to="/applied-jobs"
                >
                  <i className="bi bi-briefcase me-1"></i>My Applications
                </Link>
              </li>
            )}
            {(userRole === 'User' || userRole === 'Admin') && (
              <li className="nav-item">
                <Link 
                  className={`nav-link professional-nav-link ${location.pathname === '/resources' ? 'active' : ''}`} 
                  to="/resources"
                >
                  <i className="bi bi-book me-1"></i>Resources
                </Link>
              </li>
            )}
            {/* FAQ and Contact links - only visible to non-logged in users and regular users */}
            {userRole !== 'Admin' && (
              <>
                <li className="nav-item">
                  <Link 
                    className={`nav-link professional-nav-link ${location.pathname === '/faq' ? 'active' : ''}`} 
                    to="/faq"
                  >
                    <i className="bi bi-question-circle me-1"></i>FAQ
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className={`nav-link professional-nav-link ${location.pathname === '/contact' ? 'active' : ''}`} 
                    to="/contact"
                  >
                    <i className="bi bi-telephone me-1"></i>Contact
                  </Link>
                </li>
              </>
            )}
            {/* Hide Login link on Register, Login, User Dashboard, Company List, Applied Jobs, Resources, Admin Dashboard, User Management, FAQ, Contact, and Contact Queries pages */}
            {location.pathname !== '/register' && location.pathname !== '/login' && location.pathname !== '/dashboard' && location.pathname !== '/companies' && location.pathname !== '/applied-jobs' && location.pathname !== '/resources' && location.pathname !== '/admin-dashboard' && location.pathname !== '/admin/users' && location.pathname !== '/admin/applications' && location.pathname !== '/admin/contacts' && location.pathname !== '/faq' && location.pathname !== '/contact' &&(
              <li className="nav-item">
                <Link className="nav-link professional-nav-link" to="/login">
                  <i className="bi bi-box-arrow-in-right me-1"></i>Login
                </Link>
              </li>
            )}
            {/* Profile dropdown always at the rightmost */}
            {(userRole === 'User' || userRole === 'Admin') && profileInfo && (
              <li className="nav-item ms-auto">
                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-light" id="profile-dropdown" className="ms-3 professional-profile-toggle">
                    <i className="bi bi-person-circle me-1"></i> {profileInfo.name}
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="dropdown-menu-end professional-dropdown">
                    <div className="px-3 py-3" style={{ minWidth: 240 }}>
                      <div className="text-center mb-3">
                        <i className="bi bi-person-circle" style={{ fontSize: '2.5rem', color: '#0d6efd' }}></i>
                        <div className="mt-2">
                          <div className="fw-bold text-dark">{profileInfo.name}</div>
                          <small className="text-muted">{profileInfo.role}</small>
                        </div>
                      </div>
                      <div className="mb-2">
                        <small className="text-muted">Email</small>
                        <div className="text-dark">{profileInfo.email}</div>
                      </div>
                      {profileInfo.contactNumber && (
                        <div className="mb-3">
                          <small className="text-muted">Contact</small>
                          <div className="text-dark">{profileInfo.contactNumber}</div>
                        </div>
                      )}
                      <Dropdown.Divider />
                      <button className="btn btn-outline-danger w-100 professional-logout-btn" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-1"></i>Logout
                      </button>
                    </div>
                  </Dropdown.Menu>
                </Dropdown>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
