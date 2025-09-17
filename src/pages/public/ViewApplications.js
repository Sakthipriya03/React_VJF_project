import React, { useEffect, useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import apiService from '../../services/api';

export default function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await apiService.getAllApplicationsAdmin();
        setApplications(res.data || []);
      } catch (err) {
        console.error(err);
      } finally { setLoading(false); }
    })();
  }, []);

  const viewResume = async (id, filename) => {
    try {
      const blob = await apiService.getApplicationResumeAdmin(id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename || 'resume';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert('Could not fetch resume');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await apiService.updateApplicationStatus(id, status);
      
      // Update the applications state
      setApplications(prevApplications => 
        prevApplications.map(a => a._id === id ? { ...a, status } : a)
      );

      alert(`Application ${status.toLowerCase()} successfully!`);
    } catch (err) {
      console.error('Failed to update status:', err);
      alert(`Failed to update status: ${err.message}`);
    }
  };

  return (
    <div className='d-flex flex-column min-vh-100'>
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero text-white text-center py-5" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-4 mb-3">View Applications</h1>
          <p className="lead">Review and manage job applications</p>
        </div>
      </section>

      <section className="py-5 flex-fill">
        <div className="container">
          {loading ? <p>Loading...</p> : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>Applied At</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map(app => (
                    <tr key={app._id}>
                      <td>{app.user?.name} <br/><small>{app.user?.email}</small></td>
                      <td>{app.company?.name}</td>
                      <td>{app.user?.contactNumber}</td>
                      <td>{new Date(app.createdAt).toLocaleString()}</td>
                      <td>{app.status}</td>
                      <td>
                        {app.data ? <button className="btn btn-sm btn-outline-primary me-2" onClick={()=>viewResume(app._id, app.filename)}>View Resume</button> : null}
                        
                        {/* Only show action buttons if status is 'Applied' */}
                        {app.status === 'Applied' ? (
                          <>
                            <button 
                              className="btn btn-sm btn-success me-2" 
                            onClick={() => updateStatus(app._id, 'Shortlisted')}
                            >
                              Shortlist
                            </button>
                            <button 
                              className="btn btn-sm btn-danger" 
                            onClick={() => updateStatus(app._id, 'Rejected')}
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span className={`badge ${app.status === 'Shortlisted' ? 'bg-success' : app.status === 'Rejected' ? 'bg-danger' : 'bg-secondary'}`}>
                            {app.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}

