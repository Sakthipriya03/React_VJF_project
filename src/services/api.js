const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3005/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  getToken() {
    return localStorage.getItem('token');
  }

  setToken(token) {
    localStorage.setItem('token', token);
  }

  removeToken() {
    localStorage.removeItem('token');
  }

  buildHeaders(extra = {}) {
    const headers = { 'Content-Type': 'application/json', ...extra };
    const token = this.getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    return headers;
  }

  async request(path, options = {}) {
    const url = `${this.baseURL}${path}`;
    const cfg = {
      headers: this.buildHeaders(options.headers || {}),
      ...options,
    };
    const res = await fetch(url, cfg);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
    return data;
  }

  // Auth
  async register(payload) {
    return this.request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
  }

  async login(payload) {
    const res = await this.request('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
    if (res?.data?.token) this.setToken(res.data.token);
    return res;
  }

  // Companies
  async getCompanies(params = {}) {
    const qs = new URLSearchParams(params).toString();
    const path = qs ? `/companies?${qs}` : '/companies';
    return this.request(path, { method: 'GET' });
  }

  async createCompany(payload) {
    return this.request('/companies', { method: 'POST', body: JSON.stringify(payload) });
  }

  async updateCompany(id, payload) {
    return this.request(`/companies/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  async deleteCompany(id) {
    return this.request(`/companies/${id}`, { method: 'DELETE' });
  }

  // Applications
  async apply(companyId, formData) {
  // formData should be a FormData with 'resume' file
  const url = `${this.baseURL}/applications/apply/${companyId}`;
  const token = this.getToken();
  const res = await fetch(url, {
    method: 'POST',
    headers: token ? { 'Authorization': `Bearer ${token}` } : {},
    body: formData
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

  // Admin Statistics
  async getUserStats() {
    return this.request('/users/stats', { method: 'GET' });
  }

  // Resources
  async getResources(params = {}) {
    const qs = new URLSearchParams(params).toString();
    const path = qs ? `/resources?${qs}` : '/resources';
    return this.request(path, { method: 'GET' });
  }

  async getAllResources() {
    return this.request('/resources/admin/all', { method: 'GET' });
  }

  async createResource(payload) {
    return this.request('/resources', { method: 'POST', body: JSON.stringify(payload) });
  }

  async updateResource(id, payload) {
    return this.request(`/resources/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  async deleteResource(id) {
    return this.request(`/resources/${id}`, { method: 'DELETE' });
  }

  // User Management (Admin only)
  async getUsers(params = {}) {
    const qs = new URLSearchParams(params).toString();
    const path = qs ? `/users?${qs}` : '/users';
    return this.request(path, { method: 'GET' });
  }

  async getUser(id) {
    return this.request(`/users/${id}`, { method: 'GET' });
  }

  async updateUser(id, payload) {
    return this.request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
  }

  async deleteUser(id) {
    return this.request(`/users/${id}`, { method: 'DELETE' });
  }


async getUserApplications() {
  return this.request('/applications/user', { method: 'GET' });
}

async getAllApplicationsAdmin() {
  return this.request('/applications/admin', { method: 'GET' });
}

async getApplicationResumeAdmin(id) {
  const url = `${this.baseURL}/applications/admin/${id}/resume`;
  const token = this.getToken();
  const res = await fetch(url, { method: 'GET', headers: token ? { 'Authorization': `Bearer ${token}` } : {} });
  if (!res.ok) throw new Error('Resume fetch failed');
  const blob = await res.blob();
  return blob;
}

async updateApplicationStatus(id, status) {
  return this.request(`/applications/admin/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
}

// Contact Form
async submitContact(payload) {
  try {
    return await this.request('/contact/submit', { method: 'POST', body: JSON.stringify(payload) });
  } catch (error) {
    console.error('Contact form submission error:', error);
    throw error;
  }
}

// Contact Management (Admin only)
async getContactQueries(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const path = qs ? `/contact/admin/queries?${qs}` : '/contact/admin/queries';
  return this.request(path, { method: 'GET' });
}

async updateContactStatus(id, status) {
  return this.request(`/contact/admin/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
}

async getContactStats() {
  return this.request('/contact/admin/stats', { method: 'GET' });
}
}

const apiService = new ApiService();
export default apiService;

