import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import apiService from '../../services/api';

export default function ContactQueries() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, read: 0, replied: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const loadContacts = useCallback(async () => {
    try {
      const params = filter === 'all' ? {} : { status: filter };
      const response = await apiService.getContactQueries(params);
      setContacts(response.data.contacts || []);
    } catch (error) {
      console.error('Failed to load contacts:', error);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  const loadStats = useCallback(async () => {
    try {
      const response = await apiService.getContactStats();
      setStats(response.data || { total: 0, new: 0, read: 0, replied: 0 });
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  }, []);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'Admin') {
      navigate('/login');
      return;
    }
    
    loadContacts();
    loadStats();
  }, [navigate, filter, loadContacts, loadStats]);

  const updateStatus = async (id, newStatus) => {
    try {
      await apiService.updateContactStatus(id, newStatus);
      loadContacts();
      loadStats();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      new: 'badge bg-danger',
      read: 'badge bg-warning',
      replied: 'badge bg-success'
    };
    return badges[status] || 'badge bg-secondary';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <div className="container flex-grow-1 d-flex align-items-center justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      {/* Header */}
      <section className="hero text-white text-center py-4" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-5 mb-2">Contact Queries</h1>
          <p className="lead">Manage user inquiries and support requests</p>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="py-4 bg-light">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="text-primary">{stats.total}</h5>
                  <p className="mb-0">Total Queries</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="text-danger">{stats.new}</h5>
                  <p className="mb-0">New</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="text-warning">{stats.read}</h5>
                  <p className="mb-0">Read</p>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="text-success">{stats.replied}</h5>
                  <p className="mb-0">Replied</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Queries */}
      <section className="py-4 flex-grow-1">
        <div className="container">
          {/* Filter */}
          <div className="row mb-4">
            <div className="col-md-6">
              <select 
                className="form-select" 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Queries</option>
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>
            </div>
          </div>

          {/* Queries List */}
          <div className="row">
            {contacts.length === 0 ? (
              <div className="col-12 text-center py-5">
                <h5 className="text-muted">No contact queries found</h5>
              </div>
            ) : (
              contacts.map((contact) => (
                <div key={contact._id} className="col-12 mb-3">
                  <div className="card shadow-sm">
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-8">
                          <div className="d-flex align-items-start mb-2">
                            <h6 className="mb-0 me-3">{contact.name}</h6>
                            <span className={getStatusBadge(contact.status)}>
                              {contact.status}
                            </span>
                          </div>
                          <p className="text-muted mb-2">
                            <i className="bi bi-envelope me-1"></i>
                            {contact.email}
                          </p>
                          <p className="mb-2">{contact.message}</p>
                          <small className="text-muted">
                            <i className="bi bi-clock me-1"></i>
                            {formatDate(contact.createdAt)}
                          </small>
                        </div>
                        <div className="col-md-4 text-end">
                          <div className="btn-group-vertical" role="group">
                            {contact.status === 'new' && (
                              <button 
                                className="btn btn-sm btn-warning mb-1"
                                onClick={() => updateStatus(contact._id, 'read')}
                              >
                                Mark as Read
                              </button>
                            )}
                            {contact.status !== 'replied' && (
                              <button 
                                className="btn btn-sm btn-success"
                                onClick={() => updateStatus(contact._id, 'replied')}
                              >
                                Mark as Replied
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
