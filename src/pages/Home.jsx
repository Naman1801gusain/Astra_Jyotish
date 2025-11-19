import { Link } from 'react-router-dom'
import './Home.css'

const categories = [
  { name: 'Vedic Astrology', icon: '🔮', courses: 24 },
  { name: 'Numerology', icon: '🔢', courses: 18 },
  { name: 'Palmistry', icon: '✋', courses: 15 },
  { name: 'Tarot Reading', icon: '🃏', courses: 22 },
  { name: 'Ayurveda', icon: '🌿', courses: 28 },
  { name: 'Vastu Shastra', icon: '🏛️', courses: 12 },
]

const trendingCourses = [
  {
    title: 'Complete Vedic Astrology Mastery',
    instructor: 'Pandit Rajesh Sharma',
    rating: 4.9,
    lessons: 48,
    price: '₹2,999',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tag: 'New',
  },
  {
    title: 'Advanced Numerology & Life Path',
    instructor: 'Dr. Meera Kapoor',
    rating: 4.8,
    lessons: 36,
    price: '₹2,499',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tag: 'Hot',
  },
  {
    title: 'Ayurveda Fundamentals & Healing',
    instructor: 'Acharya Vikram Singh',
    rating: 5,
    lessons: 62,
    price: '₹3,499',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tag: 'Featured',
  },
]

const topRatedCourses = [
  {
    title: 'Kundali Reading & Analysis',
    rating: 4.95,
    videos: 52,
    price: '₹2,799',
    level: 'Intermediate',
  },
  {
    title: 'Palmistry: Lines & Mounts Decoded',
    rating: 4.87,
    videos: 41,
    price: '₹2,199',
    level: 'All Levels',
  },
  {
    title: 'Tarot Card Reading Mastery',
    rating: 4.92,
    videos: 35,
    price: '₹2,599',
    level: 'Advanced',
  },
  {
    title: 'Ayurvedic Herbs & Remedies',
    rating: 4.85,
    videos: 26,
    price: '₹1,999',
    level: 'Beginner',
  },
  {
    title: 'Vastu Shastra for Modern Homes',
    rating: 4.9,
    videos: 44,
    price: '₹2,899',
    level: 'Advanced',
  },
  {
    title: 'Muhurat & Auspicious Timing',
    rating: 4.86,
    videos: 38,
    price: '₹2,399',
    level: 'Intermediate',
  },
]

const testimonials = [
  {
    quote:
      'This platform transformed my understanding of Vedic astrology. The courses are deeply insightful and beautifully presented.',
    name: 'Priya Sharma',
    role: 'Astrology Enthusiast',
  },
  {
    quote:
      'The Ayurveda courses helped me integrate ancient wisdom into my daily life. Highly recommended!',
    name: 'Rahul Mehta',
    role: 'Wellness Practitioner',
  },
  {
    quote:
      'Learning numerology here opened new perspectives on my life path. The instructors are true masters.',
    name: 'Anjali Patel',
    role: 'Spiritual Seeker',
  },
]

function Home({ theme, setTheme }) {
  const themeLabel = theme === 'light' ? 'Dark Mode' : 'Light Mode'

  return (
    <div className={`home-page ${theme}`}>
      <header className="hero" id="home">
        <nav className="nav">
          <Link to="/" className="brand">
            <span className="sparkle">✨</span>
            Astra Jyotish
          </Link>
          <div className="nav-links">
            <Link to="/courses">Courses</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/admin">Admin</Link>
          </div>
          <button
            className="ghost-btn"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {themeLabel}
          </button>
        </nav>
        <div className="hero-content">
          <div className="hero-text">
            <p className="eyebrow">Ancient Wisdom, Modern Learning</p>
            <h1>
              Master Astrology, Numerology, Ayurveda & Spiritual Sciences
            </h1>
            <p className="subtitle">
              Discover the secrets of the cosmos through authentic Vedic teachings.
              Learn from renowned masters, unlock your destiny, and transform your life
              with timeless wisdom.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="primary btn">Browse Courses</Link>
              <button className="secondary btn">Watch Demo</button>
            </div>
            <div className="hero-stats">
              <div>
                <span>50K+</span>
                Enrolled Students
              </div>
              <div>
                <span>120+</span>
                Expert Courses
              </div>
              <div>
                <span>4.9/5</span>
                Avg Rating
              </div>
            </div>
          </div>
          <div className="hero-widget">
            <div className="video-preview">
              <div className="video-badge">Course Preview</div>
              <div className="video-thumb">
                <button className="play-btn">▶</button>
              </div>
              <div className="video-meta">
                <p>Learn from authentic Vedic masters and spiritual guides.</p>
                <span>DRM Secure • Subtitles • Lifetime Access</span>
              </div>
            </div>
            <div className="payment-card">
              <p>Secure checkout with Razorpay</p>
              <div className="payment-row">
                <span>UPI</span>
                <span>Cards</span>
                <span>Net Banking</span>
              </div>
              <button className="primary block">Secure Purchase</button>
            </div>
          </div>
        </div>
        <div className="search-bar">
          <input placeholder="Search courses on Astrology, Numerology, Ayurveda, Palmistry..." />
          <div className="quick-filters">
            <button>Vedic Astrology</button>
            <button>Numerology</button>
            <button>Ayurveda</button>
            <button>Tarot</button>
          </div>
        </div>
      </header>

      <main>
        <section className="categories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Explore by subject</p>
              <h2>Featured Categories</h2>
            </div>
            <Link to="/courses">View all</Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article key={category.name}>
                <span className="icon">{category.icon}</span>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.courses} expert courses</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="trending">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Most popular courses</p>
              <h2>Trending Courses</h2>
            </div>
            <div className="slider-controls">
              <button>‹</button>
              <button>›</button>
            </div>
          </div>
          <div className="trending-row">
            {trendingCourses.map((course) => (
              <article
                key={course.title}
                className="trending-card"
                style={{ background: course.gradient }}
              >
                <div className="card-tag">{course.tag}</div>
                <h3>{course.title}</h3>
                <p>{course.instructor}</p>
                <div className="card-meta">
                  <span>★ {course.rating}</span>
                  <span>{course.lessons} videos</span>
                  <span>{course.price}</span>
                </div>
                <Link to={`/course/${course.title.toLowerCase().replace(/\s+/g, '-')}`} className="ghost-btn">View Details</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="top-rated">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Loved by students</p>
              <h2>Top Rated Courses</h2>
            </div>
            <div className="pill">Updated daily</div>
          </div>
          <div className="top-rated-grid">
            {topRatedCourses.map((course) => (
              <article key={course.title} className="top-card">
                <div>
                  <p className="pill subtle">{course.level}</p>
                  <h3>{course.title}</h3>
                </div>
                <div className="top-meta">
                  <span>★ {course.rating}</span>
                  <span>{course.videos} videos</span>
                  <span>{course.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Student reviews</p>
              <h2>Testimonials</h2>
            </div>
            <span className="pill">4.9 / 5</span>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name}>
                <p>"{testimonial.quote}"</p>
                <strong>{testimonial.name}</strong>
                <small>{testimonial.role}</small>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home

