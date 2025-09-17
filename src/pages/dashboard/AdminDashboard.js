import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import apiService from '../../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [userCount, setUserCount] = useState(0);
  const [companyCount, setCompanyCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);
  const [adminName, setAdminName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('loggedInUser');
    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');
    
    // Check if user is properly authenticated as Admin
    if (!name || !role || !email || role !== 'Admin') {
      navigate('/login');
      return;
    }
    
    setAdminName(name);
    
    // Load all statistics from API
    (async () => {
      try {
        // Get user statistics
        const userStatsRes = await apiService.getUserStats();
        const userStats = userStatsRes?.data || {};
        setUserCount(userStats.userCount || 0);
        
        // Get company count
        const companiesRes = await apiService.getCompanies();
        const companies = companiesRes?.data?.companies || [];
        setCompanyCount(companies.length);
        
        // Count total applications (sum of all appliedJobs_* arrays)
        // Note: This is still from localStorage as applications are stored locally
        let totalApplications = 0;
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('appliedJobs_')) {
            const arr = JSON.parse(localStorage.getItem(key) || '[]');
            totalApplications += arr.length;
          }
        });
        setApplicationCount(totalApplications);
        
      } catch (e) {
        console.error('Failed to load dashboard statistics:', e);
        setUserCount(0);
        setCompanyCount(0);
        setApplicationCount(0);
      }
    })();
  }, [navigate]);


  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      {/* Hero Banner */}
      <section className="hero text-white text-center py-5" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-4" id="welcomeMessage">Welcome{adminName && `, ${adminName}`}</h1>
          <p className="lead">Manage companies, users, and job applications from your dashboard.</p>
        </div>
      </section>
      <div className="container my-4 flex-grow-1">
        <section className="py-4 bg-light">
          <div className="container">
            <h4 className="text-center mb-4">Admin Overview</h4>
            <div className="row text-center">
              <div className="col-md-4 mb-3">
                <div className="card card-stat shadow-sm p-4">
                  <h3>{userCount} Users</h3>
                  <p>Active participants on the platform</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card card-stat shadow-sm p-4">
                  <h3>{companyCount} Companies</h3>
                  <p>Registered employers</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card card-stat shadow-sm p-4">
                  <h3>{applicationCount} Applications</h3>
                  <p>Total job applications</p>
                </div>
              </div>
              {/* Additional admin feature cards */}
              <div className="col-md-4 mb-3">
                <div className="card card-stat shadow-sm p-4">
                  <h3>Live Events</h3>
                  <p>Manage and schedule virtual sessions</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card card-stat shadow-sm p-4">
                  <h3>Reports</h3>
                  <p>View analytics and export data</p>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card card-stat shadow-sm p-4">
                  <h3>Support Tickets</h3>
                  <p>Track and resolve user issues</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
