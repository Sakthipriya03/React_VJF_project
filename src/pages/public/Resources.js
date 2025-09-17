import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { Card, Button, Form, Alert, Badge, Modal } from 'react-bootstrap';
import apiService from '../../services/api';

// Placeholder for any default resources (currently empty)
const defaultResources = [];

export default function Resources() {
  // React Router navigation hook
  const navigate = useNavigate();

  // State for list of resources
  const [resources, setResources] = useState([]);
  // State for loading spinner
  const [loading, setLoading] = useState(true);
  // State for user role (Admin/User)
  const [userRole, setUserRole] = useState(null);
  // State for new or edited resource form
  const [newResource, setNewResource] = useState({
    title: '',
    description: '',
    url: '',
    type: ''
  });
  // State for currently editing resource
  const [editingResource, setEditingResource] = useState(null);
  // State for showing/hiding modal
  const [showModal, setShowModal] = useState(false);
  // State for success message
  const [successMessage, setSuccessMessage] = useState('');
  // State for error message
  const [errorMessage, setErrorMessage] = useState('');

  // On component mount: check user role and load resources
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
    
    // Redirect to login if not authorized
    if (role !== 'User' && role !== 'Admin') {
      navigate('/login');
      return;
    }
    
    loadResources();
  }, [navigate]);

  // Fetch resources from API and update state. 
  // Fetch resources from API, combine with defaults, handle errors, and update state.
  const loadResources = async () => {
    try {
      setLoading(true);
      const res = await apiService.getResources();
      const dbResources = res?.data?.resources || [];
      
      // Combine default resources with database resources
      const allResources = [
        ...defaultResources,
        ...dbResources.map(resource => ({
          ...resource,
          id: resource._id,
          free: resource.isFree
        }))
      ];
      
      setResources(allResources);
    } catch (error) {
      console.error('Failed to load resources:', error);
      setErrorMessage('Failed to load resources');
      // Fallback to default resources if API fails
      setResources(defaultResources);
    } finally {
      setLoading(false);
    }
  };

  // Handle form input changes for new/edit resource
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewResource(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle submit for adding a new resource
  const handleSubmitResource = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!newResource.title || !newResource.url || !newResource.type) return;
    
    try {
      setErrorMessage('');
      await apiService.createResource(newResource);
      setSuccessMessage('Resource added successfully!');
      // Reset form
      setNewResource({ 
        title: '', 
        description: '', 
        url: '', 
        type: '',
      });
      setShowModal(false);
      loadResources(); // Reload resources
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to add resource');
    }
  };

  // Prepare form for editing an existing resource
  const handleEditResource = (resource) => {
    setEditingResource(resource);
    setNewResource({
      title: resource.title,
      description: resource.description,
      url: resource.url,
      category: resource.category,
      type: resource.type,
      isFree: resource.free
    });
    setShowModal(true);
  };

  // Handle submit for updating an existing resource
  const handleUpdateResource = async (e) => {
    e.preventDefault();
    if (!editingResource) return;
    
    try {
      setErrorMessage('');
      await apiService.updateResource(editingResource.id, newResource);
      setSuccessMessage('Resource updated successfully!');
      setEditingResource(null);
      // Reset form
      setNewResource({ 
        title: '', 
        description: '', 
        url: '', 
        type: '',
      });
      setShowModal(false);
      loadResources(); // Reload resources
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to update resource');
    }
  };

  // Handle deleting a resource (with confirmation)
  const handleDeleteResource = async (resourceId) => {
    if (!window.confirm('Are you sure you want to delete this resource?')) return;
    
    try {
      setErrorMessage('');
      await apiService.deleteResource(resourceId);
      setSuccessMessage('Resource deleted successfully!');
      loadResources(); // Reload resources
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to delete resource');
    }
  };

  // Reset form and close modal
  const handleCloseModal = () => {
    setShowModal(false);
    setEditingResource(null);
    setNewResource({ 
      title: '', 
      description: '', 
      url: '', 
      category: 'learning',
      type: '',
      isFree: true
    });
    setErrorMessage('');
  };

  // Component for displaying a single resource card
  const ResourceCard = ({ resource }) => (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h6 mb-1">{resource.title}</Card.Title>
          <div>
            {/* Show "Free" badge if resource is free */}
            {resource.free && <Badge bg="success" className="me-1">Free</Badge>}
            {/* Show resource type */}
            <Badge bg="secondary">{resource.type}</Badge>
          </div>
        </div>
        <Card.Text className="text-muted small mb-3">
          {resource.description}
        </Card.Text>
        <div className="d-flex gap-2">
          {/* Button to visit resource */}
          <Button 
            variant="outline-primary" 
            size="sm" 
            href={resource.url} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Visit Resource
          </Button>
          {/* Admin-only edit and delete buttons */}
          {userRole === 'Admin' && (
            <>
              <Button 
                variant="outline-warning" 
                size="sm"
                onClick={() => handleEditResource(resource)}
              >
                Edit
              </Button>
              <Button 
                variant="outline-danger" 
                size="sm"
                onClick={() => handleDeleteResource(resource.id)}
              >
                Delete
              </Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );

  // Show loading spinner while fetching resources
  if (loading) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <div className="container flex-grow-1 d-flex align-items-center justify-content-center">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading resources...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Main render: navbar, hero, resource cards, modal, and footer
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero text-white text-center py-5" style={{ background: 'linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)' }}>
        <div className="container">
          <h1 className="display-4 mb-3">Resources Hub</h1>
          <p className="lead">Discover helpful tools, courses, and resources to boost your career and skills</p>
          {/* Show "Add New Resource" button for Admins */}
          {userRole === 'Admin' && (
            <Button 
              variant="light" 
              onClick={() => setShowModal(true)}
              className="mt-3"
            >
              Add New Resource
            </Button>
          )}
        </div>
      </section>

      <section className="container py-5 flex-grow-1">

        {/* Show success or error messages */}
        {successMessage && <Alert variant="success">{successMessage}</Alert>}
        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

        <div className="row g-4">
          {/* Render all resource cards */}
          {resources.map((resource, index) => (
            <div key={resource.id || index} className="col-md-6 col-lg-4">
              <ResourceCard resource={resource} />
            </div>
          ))}
          {/* If no resources, show message and add button for Admin */}
          {resources.length === 0 && (
            <div className="col-12 text-center text-muted">
              <p>No resources available yet.</p>
              {userRole === 'Admin' && (
                <Button variant="outline-primary" onClick={() => setShowModal(true)}>
                  Add First Resource
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Modal for adding or editing a resource */}
        <Modal show={showModal} onHide={handleCloseModal} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>
              {editingResource ? 'Edit Resource' : 'Add New Resource'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
            <Form onSubmit={editingResource ? handleUpdateResource : handleSubmitResource}>
              <div className="row g-3">
                <div className="col-md-6">
                  <Form.Group>
                    <Form.Label>Resource Title *</Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={newResource.title}
                      onChange={handleInputChange}
                      placeholder="e.g., FreeCodeCamp"
                      required
                    />
                  </Form.Group>
                </div>
                <div className="col-md-6">
                  <Form.Group>
                    <Form.Label>Resource Type *</Form.Label>
                    <Form.Control
                      type="text"
                      name="type"
                      value={newResource.type}
                      onChange={handleInputChange}
                      placeholder="e.g., Course Platform"
                      required
                    />
                  </Form.Group>
                </div>
                <div className="col-md-6">
                  <Form.Group>
                    <Form.Label>URL *</Form.Label>
                    <Form.Control
                      type="url"
                      name="url"
                      value={newResource.url}
                      onChange={handleInputChange}
                      placeholder="https://example.com"
                      required
                    />
                  </Form.Group>
                </div>
                <div className="col-12">
                  <Form.Group>
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="description"
                      value={newResource.description}
                      onChange={handleInputChange}
                      placeholder="Brief description of what this resource offers..."
                    />
                  </Form.Group>
                </div>
              </div>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={editingResource ? handleUpdateResource : handleSubmitResource}
            >
              {editingResource ? 'Update Resource' : 'Add Resource'}
            </Button>
          </Modal.Footer>
        </Modal>
      </section>
      <Footer />
    </div>
  );
}