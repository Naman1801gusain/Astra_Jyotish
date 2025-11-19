import { Link } from 'react-router-dom'
import './Admin.css'

const adminModules = [
  'Dashboard',
  'Course Management',
  'Add Course',
  'Add Videos',
  'User Management',
  'Payment Logs',
  'Security Settings',
]

function Admin({ theme }) {
  return (
    <div className={`admin-page ${theme}`}>
      <nav className="nav">
        <Link to="/" className="brand">
          <span className="sparkle">✨</span>
          Astra Jyotish Admin
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      <main className="admin-main">
        <div className="admin-grid">
          <aside className="admin-sidebar">
            {adminModules.map((module) => (
              <button key={module} className={module === 'Dashboard' ? 'active' : ''}>
                {module}
              </button>
            ))}
          </aside>

          <div className="admin-content">
            <div className="admin-header">
              <h1>Admin Dashboard</h1>
              <p>Manage courses, users, and platform settings</p>
            </div>

            <div className="stat-row">
              <article className="stat-card">
                <p>Sales (30d)</p>
                <h3>₹182K</h3>
                <span className="positive">+18%</span>
              </article>
              <article className="stat-card">
                <p>Active Learners</p>
                <h3>24,210</h3>
                <span className="neutral">Stable</span>
              </article>
              <article className="stat-card">
                <p>Avg Rating</p>
                <h3>4.91</h3>
                <span className="positive">New high</span>
              </article>
              <article className="stat-card">
                <p>Total Courses</p>
                <h3>120</h3>
                <span className="neutral">Active</span>
              </article>
            </div>

            <div className="admin-panels">
              <div className="admin-panel">
                <h4>Course Management</h4>
                <p>Upload thumbnails, set pricing, mark free demos, manage curriculum.</p>
                <button className="primary">Add New Course</button>
              </div>
              <div className="admin-panel">
                <h4>Video Management</h4>
                <p>Upload videos, set which 2 are free demos, add resources (PDFs, ZIPs).</p>
                <button className="primary">Manage Videos</button>
              </div>
              <div className="admin-panel">
                <h4>Security Settings</h4>
                <ul>
                  <li>Enable 2FA for admins</li>
                  <li>Rotate API keys</li>
                  <li>Monitor login logs</li>
                  <li>DRM settings</li>
                </ul>
                <button className="secondary">Configure Security</button>
              </div>
              <div className="admin-panel">
                <h4>Payment Logs</h4>
                <p>Razorpay transaction IDs, status, refund actions, revenue reports.</p>
                <button className="secondary">Review Logs</button>
              </div>
              <div className="admin-panel">
                <h4>User Management</h4>
                <p>View all users, manage roles, suspend accounts, view activity.</p>
                <button className="secondary">Manage Users</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Admin

