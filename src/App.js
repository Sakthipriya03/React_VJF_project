import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/public/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import UserDashboard from './pages/dashboard/UserDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import UserManagement from './pages/dashboard/UserManagement';
import CompanyList from './pages/public/CompanyList';
import AppliedJobs from './pages/public/AppliedJobs';
import Resources from './pages/public/Resources';
import ViewApplications from './pages/public/ViewApplications';
import FAQ from './pages/public/FAQ';
import ContactUs from './pages/public/ContactUs';
import ContactQueries from './pages/dashboard/ContactQueries';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/applications" element={<ViewApplications />} />
        <Route path="/admin/contacts" element={<ContactQueries />} />
        <Route path="/companies" element={<CompanyList />} />
        <Route path="/applied-jobs" element={<AppliedJobs />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </Router>
  );
}

export default App;
