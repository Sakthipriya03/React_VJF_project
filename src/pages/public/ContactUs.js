import React, { useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import apiService from '../../services/api';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Basic client-side validation
    if (!formData.name || formData.name.length < 2) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }
    if (!formData.email || !formData.email.includes('@')) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }
    if (!formData.message || formData.message.length < 10) {
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      console.log('Submitting contact form with data:', formData);
      await apiService.submitContact(formData);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero text-white text-center py-5" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-4 mb-3">Contact Us</h1>
          <p className="lead">Get in touch with our team. We're here to help!</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-5 bg-light flex-grow-1">
        <div className="container">
          <div className="row justify-content-center">
            {/* Simple Contact Form */}
            <div className="col-lg-6 col-md-8">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <h3 className="card-title text-primary mb-4 text-center">Contact Us</h3>
                  
                  {submitStatus === 'success' && (
                    <div className="alert alert-success" role="alert">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Thank you for your message! We'll get back to you soon.
                    </div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <div className="alert alert-danger" role="alert">
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      Sorry, there was an error sending your message. Please try again.
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email *</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="message" className="form-label">Message *</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="How can we help you?"
                        required
                      ></textarea>
                    </div>
                    
                    <div className="d-grid">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-send me-2"></i>
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

          </div>
          
          {/* Simple Contact Info */}
          <div className="row mt-4">
            <div className="col-12 text-center">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <h5 className="text-primary mb-3">Other Ways to Reach Us</h5>
                  <div className="row justify-content-center">
                    <div className="col-md-4 mb-3">
                      <i className="bi bi-envelope-fill text-primary me-2"></i>
                      <span>support@jobfair.com</span>
                    </div>
                    <div className="col-md-4 mb-3">
                      <i className="bi bi-telephone-fill text-primary me-2"></i>
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="col-md-4 mb-3">
                      <i className="bi bi-clock-fill text-primary me-2"></i>
                      <span>Mon-Fri 9AM-6PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
