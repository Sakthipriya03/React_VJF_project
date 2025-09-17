import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import apiService from '../../services/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const errors = [];
    if (password.length < 8) errors.push('At least 8 characters');
    if (!/[a-z]/.test(password)) errors.push('One lowercase letter');
    if (!/[A-Z]/.test(password)) errors.push('One uppercase letter');
    if (!/\d/.test(password)) errors.push('One number');
    if (!/[@$!%*?&]/.test(password)) errors.push('One special character (@$!%*?&)');
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    
    const passwordErrors = validatePassword(password);
    if (passwordErrors.length > 0) {
      setError(`Password must contain: ${passwordErrors.join(', ')}`);
      setLoading(false);
      return;
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      setLoading(false);
      return;
    }
    try {
      const res = await apiService.register({ name, email, password, contactNumber: contact, role: 'User' });
      if (res.success) {
        setSuccess('Registration successful! Please log in.');
        setTimeout(() => navigate('/login'), 1500);
      }
    } catch (err) {
      // Handle backend validation errors
      if (err.message && err.message.includes('Password must contain')) {
        setError(err.message);
      } else if (err.message && err.message.includes('Email already registered')) {
        setError('This email is already registered. Please use a different email or try logging in.');
      } else if (err.message && err.message.includes('Contact number must be exactly 10 digits')) {
        setError('Please enter a valid 10-digit contact number.');
      } else {
        setError(err.message || 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="row justify-content-center w-100">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h2 className="mb-4 text-center">Register</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="signupName" className="form-label">Name</label>
                    <input type="text" className="form-control" id="signupName" value={name} onChange={e => setName(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="signupEmail" className="form-label">Email</label>
                    <input type="email" className="form-control" id="signupEmail" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="contactNumber" className="form-label">Contact</label>
                    <input type="tel" className="form-control" id="contactNumber" pattern="\d{10}" maxLength="10" placeholder="Enter 10-digit number" title="Enter exactly 10 digits" value={contact} onChange={e => setContact(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="signupPassword" className="form-label">Password</label>
                    <input type="password" className="form-control" id="signupPassword" value={password} onChange={e => setPassword(e.target.value)} required />
                    <div className="form-text">
                      <small className="text-muted">
                        Password must contain at least 8 characters with:
                        <br />• One uppercase letter (A-Z)
                        <br />• One lowercase letter (a-z)
                        <br />• One number (0-9)
                        <br />• One special character (@$!%*?&)
                      </small>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" id="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                  </div>
                  <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Sign Up'}
                  </button>
                  <p className="mt-3 text-center">
                    Already have an account? <Link to="/login">Login here</Link>
                  </p>
                  <div className="mt-3 p-3 bg-info bg-opacity-10 rounded">
                    <small className="text-info">
                      <i className="bi bi-info-circle me-1"></i>
                      All registrations are for regular users. Admin access is restricted.
                    </small>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
