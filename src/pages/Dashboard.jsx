import { Link } from 'react-router-dom'
import './Dashboard.css'

const dashboardCourses = [
  {
    title: 'Complete Vedic Astrology Mastery',
    progress: 72,
    badge: 'Resume Lesson 7',
    lastWatched: 'Planetary Positions & Houses',
  },
  {
    title: 'Advanced Numerology & Life Path',
    progress: 34,
    badge: 'Continue',
    lastWatched: 'Life Path Number Calculation',
  },
  {
    title: 'Ayurveda Fundamentals & Healing',
    progress: 12,
    badge: 'New',
    lastWatched: 'Introduction to Doshas',
  },
]

function Dashboard({ theme }) {
  return (
    <div className={`dashboard-page ${theme}`}>
      <nav className="nav">
        <Link to="/" className="brand">
          <span className="sparkle">✨</span>
          Astra Jyotish
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/dashboard" className="active">Dashboard</Link>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-grid">
          <aside className="dashboard-sidebar">
            <nav className="vertical-nav">
              <button className="active">My Courses</button>
              <button>Continue Learning</button>
              <button>Wishlist</button>
              <button>My Profile</button>
              <button>Purchase History</button>
              <button>Logout</button>
            </nav>
            <div className="profile-card">
              <div className="avatar-large">AS</div>
              <h4>Astrology Seeker</h4>
              <p>Member since 2024</p>
              <div className="security-info">
                <h5>Security</h5>
                <p>2FA Enabled · Last login 2h ago</p>
                <button className="secondary">Manage Account</button>
              </div>
            </div>
          </aside>

          <div className="dashboard-content">
            <div className="dashboard-header">
              <h1>My Learning Dashboard</h1>
              <p>Continue your journey into ancient wisdom</p>
            </div>

            <section className="continue-learning">
              <h2>Continue Learning</h2>
              <div className="courses-list">
                {dashboardCourses.map((course) => (
                  <article key={course.title} className="dashboard-card">
                    <header>
                      <h3>{course.title}</h3>
                      <span className="pill subtle">{course.badge}</span>
                    </header>
                    <div className="progress">
                      <div style={{ width: `${course.progress}%` }} />
                    </div>
                    <footer>
                      <span>{course.progress}% complete</span>
                      <small>Last watched: {course.lastWatched}</small>
                      <div className="card-actions">
                        <Link to="/course/1" className="secondary btn">Resume</Link>
                        <button className="ghost-btn">Details</button>
                      </div>
                    </footer>
                  </article>
                ))}
              </div>
            </section>

            <section className="wishlist-section">
              <h2>My Wishlist</h2>
              <p className="empty-state">No courses in wishlist yet</p>
            </section>

            <section className="purchase-history">
              <h2>Purchase History</h2>
              <div className="history-list">
                <article className="history-item">
                  <div>
                    <h4>Complete Vedic Astrology Mastery</h4>
                    <small>Purchased on Nov 15, 2024</small>
                  </div>
                  <div>
                    <span className="price">₹2,999</span>
                    <button className="secondary">Download Invoice</button>
                  </div>
                </article>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard

