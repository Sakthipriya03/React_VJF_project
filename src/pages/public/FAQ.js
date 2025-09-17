import React, { useState } from 'react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "How do I register for the Job Fair?",
      answer: "You can register by clicking the 'Register Now' button on our homepage or navigating to the Register page. Fill in your details including name, email, contact number, and create a secure password. Once registered, you'll be able to browse companies, apply for jobs, and access all platform features."
    },
    {
      question: "What types of jobs are available?",
      answer: "Our Job Fair features opportunities across various sectors including IT, Finance, E-Commerce, EdTech, and Consulting. We offer Full-Time positions, Part-Time roles, and Internships. Each job listing includes detailed requirements, perks, and company information to help you make informed decisions."
    },
    {
      question: "How do I apply for a job?",
      answer: "To apply for a job, first log in to your account and browse the company listings. Click on any company that interests you to view job details. Click the 'Apply Now' button and upload your resume. Your application will be submitted to the company, and you can track its status in your dashboard."
    },
    {
      question: "Can I track my application status?",
      answer: "Yes! Once you apply for a job, you can track your application status in your dashboard. Applications can have three statuses: 'Applied' (initial status), 'Shortlisted' (if the company is interested), or 'Rejected'. You'll be notified of any status changes."
    },
    {
      question: "What if I forget my password?",
      answer: "If you forget your password, you can reset it by clicking the 'Forgot Password' link on the login page. Enter your registered email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password."
    },
    {
      question: "Are there any resources to help with my job search?",
      answer: "Absolutely! We provide a comprehensive Resources section with career guidance materials, resume tips, interview preparation guides, and industry insights. These resources are free and designed to help you succeed in your job search and career development."
    },
    {
      question: "How can I contact support if I need help?",
      answer: "If you need assistance, you can reach our support team through the contact information provided in the footer. We also have a help desk available during business hours. For technical issues, please include your user ID and a description of the problem for faster resolution."
    }
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero text-white text-center py-5" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-4 mb-3">Frequently Asked Questions</h1>
          <p className="lead">Find answers to common questions about our Job Fair Portal</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-light flex-grow-1">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion" id="faqAccordion">
                {faqData.map((faq, index) => (
                  <div key={index} className="accordion-item mb-3 shadow-sm">
                    <h2 className="accordion-header" id={`heading${index}`}>
                      <button
                        className={`accordion-button ${openIndex === index ? '' : 'collapsed'}`}
                        type="button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={openIndex === index ? 'true' : 'false'}
                        aria-controls={`collapse${index}`}
                        style={{
                          backgroundColor: openIndex === index ? '#f8f9fa' : '#fff',
                          border: 'none',
                          boxShadow: 'none'
                        }}
                      >
                        <strong className="text-primary">{faq.question}</strong>
                      </button>
                    </h2>
                    <div
                      id={`collapse${index}`}
                      className={`accordion-collapse collapse ${openIndex === index ? 'show' : ''}`}
                      aria-labelledby={`heading${index}`}
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body">
                        <p className="mb-0 text-muted">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Help Section */}
          <div className="row justify-content-center mt-5">
            <div className="col-lg-8 text-center">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <h3 className="card-title text-primary mb-3">Still Have Questions?</h3>
                  <p className="card-text text-muted mb-4">
                    Can't find the answer you're looking for? Our support team is here to help!
                  </p>
                  <a href="/contact" className="btn btn-primary mb-3">
                    <i className="bi bi-envelope me-2"></i>
                    Contact Us
                  </a>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center justify-content-center">
                        <i className="bi bi-envelope-fill text-primary me-2"></i>
                        <span>support@jobfair.com</span>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex align-items-center justify-content-center">
                        <i className="bi bi-telephone-fill text-primary me-2"></i>
                        <span>+1 (555) 123-4567</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted small mt-3">
                    <strong>Support Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM
                  </p>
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
