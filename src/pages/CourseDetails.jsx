import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import './CourseDetails.css'

const lectureChapters = [
  {
    title: 'Introduction to Vedic Astrology',
    duration: '04:12',
    isFree: true,
  },
  {
    title: 'Understanding Birth Charts & Planets',
    duration: '08:47',
    isFree: true,
  },
  {
    title: 'Planetary Positions & Houses',
    duration: '12:24',
  },
  {
    title: 'Dasha Systems & Timing',
    duration: '10:55',
  },
  {
    title: 'Remedies & Gemstone Therapy',
    duration: '07:31',
  },
  {
    title: 'Advanced Chart Analysis',
    duration: '09:18',
  },
]

const courseData = {
  1: {
    title: 'Complete Vedic Astrology Mastery',
    category: 'Vedic Astrology',
    instructor: 'Pandit Rajesh Sharma',
    instructorRole: 'Renowned Vedic Astrologer',
    rating: 4.9,
    lastUpdated: 'Updated Nov 2024',
    price: '₹2,999',
    description: 'Master the ancient science of Vedic astrology. Learn to read birth charts, understand planetary influences, predict life events, and provide accurate guidance.',
    level: 'Intermediate',
    duration: '12h 30m',
    videos: 48,
    certification: 'Included',
  },
}

function CourseDetails({ theme }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = courseData[id] || courseData[1]
  const [selectedVideo, setSelectedVideo] = useState(lectureChapters[0])
  const [lockMessage, setLockMessage] = useState('')
  const [isPurchased, setIsPurchased] = useState(false)

  const handleVideoClick = (chapter) => {
    if (chapter.isFree || isPurchased) {
      setSelectedVideo(chapter)
      setLockMessage('')
      return
    }
    setLockMessage(
      `"${chapter.title}" is a paid lecture. Please purchase the course to unlock.`
    )
  }

  const handlePurchase = () => {
    // Simulate payment
    setIsPurchased(true)
    setLockMessage('')
    alert('Payment successful! All lectures are now unlocked.')
  }

  return (
    <div className={`course-details-page ${theme}`}>
      <nav className="nav">
        <Link to="/" className="brand">
          <span className="sparkle">✨</span>
          Astra Jyotish
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      <main>
        <section className="course-header-section">
          <div className="course-header-card">
            <div>
              <p className="pill">{course.category}</p>
              <h1>{course.title}</h1>
              <div className="instructor-row">
                <div className="avatar">RS</div>
                <div>
                  <strong>{course.instructor}</strong>
                  <p>{course.instructorRole}</p>
                </div>
                <span className="rating">★ {course.rating}</span>
                <span className="updated">{course.lastUpdated}</span>
              </div>
              <p className="course-description">{course.description}</p>
            </div>
            <div className="course-cta">
              <p className="price">{course.price}</p>
              <small>Lifetime access • 14-day guarantee</small>
              <div className="cta-row">
                <button className="primary block" onClick={handlePurchase}>
                  {isPurchased ? 'Go to Dashboard' : 'Buy Now'}
                </button>
                <button className="secondary block">Add to Wishlist</button>
              </div>
            </div>
          </div>
        </section>

        <section className="preview-video-section">
          <div className="preview-video">
            <div className="video-shell">
              <div className="video-overlay">
                <button className="play-btn">▶</button>
                <p>Course Preview: Introduction to Vedic Astrology (2:14)</p>
              </div>
            </div>
            <aside className="preview-meta">
              <div>
                <strong>Category</strong>
                <p>{course.category}</p>
              </div>
              <div>
                <strong>Level</strong>
                <p>{course.level}</p>
              </div>
              <div>
                <strong>Duration</strong>
                <p>{course.duration}</p>
              </div>
              <div>
                <strong>Certification</strong>
                <p>{course.certification}</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="lectures-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Curriculum</p>
              <h2>Video Lecture List with Free Demos</h2>
            </div>
            <p className="pill">2 free demos</p>
          </div>
          <div className="lecture-layout">
            <div className="lecture-list">
              {lectureChapters.map((chapter, index) => (
                <button
                  key={chapter.title}
                  className={`lecture-row ${
                    selectedVideo.title === chapter.title ? 'active' : ''
                  } ${isPurchased || chapter.isFree ? 'unlocked' : 'locked'}`}
                  onClick={() => handleVideoClick(chapter)}
                >
                  <span className="serial">{(index + 1).toString().padStart(2, '0')}</span>
                  <div className="lecture-info">
                    <p>{chapter.title}</p>
                    <small>{chapter.duration}</small>
                  </div>
                  {chapter.isFree ? (
                    <span className="free-tag">FREE</span>
                  ) : isPurchased ? (
                    <span className="unlock-tag">✓ Unlocked</span>
                  ) : (
                    <span className="lock-tag">🔒 Premium</span>
                  )}
                </button>
              ))}
            </div>
            <div className="lecture-player">
              <div className="player-shell">
                <div className="player-status">Now playing</div>
                <h3>{selectedVideo.title}</h3>
                <p>Duration: {selectedVideo.duration}</p>
                <div className="player-controls">
                  <button>0.5x</button>
                  <button>1x</button>
                  <button>1.5x</button>
                  <button>2x</button>
                </div>
                <div className="player-footer">
                  <button className="secondary">View Notes</button>
                  <button className="primary">Mark as Completed</button>
                </div>
              </div>
              {lockMessage && (
                <div className="lock-message">
                  <p>{lockMessage}</p>
                  <button className="primary" onClick={handlePurchase}>
                    Purchase Course
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default CourseDetails

