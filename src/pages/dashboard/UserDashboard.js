import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

export default function UserDashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('loggedInUser');
    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');
    
    // Check if user is properly authenticated
    if (!name || !role || !email || role !== 'User') {
      navigate('/login');
    } else {
      setUserName(name);
    }
  }, [navigate]);


  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <Navbar />
      {/* Hero Banner */}
      <section className="hero text-white text-center py-5" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-4" id="welcomeMessage">Welcome{userName && `, ${userName}`}</h1>
          <p className="lead">Explore top companies, apply for jobs, and attend virtual sessions – all in one place!</p>
        </div>
      </section>
      {/* Highlights Section */}
      <section id="highlights" className="event-highlights py-5 bg-light flex-grow-1">
        <div className="container">
          <h2 className="text-center mb-4">Your Dashboard Highlights</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <Link to="/companies" className="text-decoration-none">
                <div className="card shadow-sm p-4 h-100 hover-card">
                  <div className="card-body d-flex flex-column">
                    <div className="mb-3">
                      <i className="bi bi-building text-primary" style={{ fontSize: '2.5rem' }}></i>
                    </div>
                    <h3 className="card-title">100+ Companies</h3>
                    <p className="card-text">Connect with top recruiters</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4 h-100">
                <div className="card-body d-flex flex-column">
                  <div className="mb-3">
                    <i className="bi bi-calendar-event text-success" style={{ fontSize: '2.5rem' }}></i>
                  </div>
                  <h3 className="card-title">Live Events</h3>
                  <p className="card-text">Join sessions and workshops</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/applied-jobs" className="text-decoration-none">
                <div className="card shadow-sm p-4 h-100 hover-card">
                  <div className="card-body d-flex flex-column">
                    <div className="mb-3">
                      <i className="bi bi-briefcase text-warning" style={{ fontSize: '2.5rem' }}></i>
                    </div>
                    <h3 className="card-title">Job Applications</h3>
                    <p className="card-text">Apply and track your status</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card shadow-sm p-4 h-100">
                <div className="card-body d-flex flex-column">
                  <div className="mb-3">
                    <i className="bi bi-bookmark text-info" style={{ fontSize: '2.5rem' }}></i>
                  </div>
                  <h3 className="card-title">Saved Jobs</h3>
                  <p className="card-text">Bookmark jobs you're interested in</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/resources" className="text-decoration-none">
                <div className="card shadow-sm p-4 h-100 hover-card">
                  <div className="card-body d-flex flex-column">
                    <div className="mb-3">
                      <i className="bi bi-file-earmark-text text-danger" style={{ fontSize: '2.5rem' }}></i>
                    </div>
                    <h3 className="card-title">Resume Tips</h3>
                    <p className="card-text">Get tips to improve your resume</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className="col-md-4 mb-3">
              <Link to="/contact" className="text-decoration-none">
                <div className="card shadow-sm p-4 h-100 hover-card">
                  <div className="card-body d-flex flex-column">
                    <div className="mb-3">
                      <i className="bi bi-headset text-secondary" style={{ fontSize: '2.5rem' }}></i>
                    </div>
                    <h3 className="card-title">Support</h3>
                    <p className="card-text">Need help? Contact our support team</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
