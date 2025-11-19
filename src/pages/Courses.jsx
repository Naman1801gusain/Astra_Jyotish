import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Courses.css'

const allCourses = [
  {
    id: 1,
    title: 'Complete Vedic Astrology Mastery',
    description: 'Learn to read birth charts, understand planetary influences, and predict life events.',
    videos: 48,
    duration: '12h 30m',
    price: '₹2,999',
    rating: 4.9,
    category: 'Vedic Astrology',
    level: 'Intermediate',
  },
  {
    id: 2,
    title: 'Advanced Numerology & Life Path',
    description: 'Master the art of numbers and discover your life purpose through numerology.',
    videos: 36,
    duration: '9h 15m',
    price: '₹2,499',
    rating: 4.8,
    category: 'Numerology',
    level: 'All Levels',
  },
  {
    id: 3,
    title: 'Ayurveda Fundamentals & Healing',
    description: 'Understand doshas, herbs, and natural healing methods from ancient Ayurveda.',
    videos: 62,
    duration: '15h 20m',
    price: '₹3,499',
    rating: 5,
    category: 'Ayurveda',
    level: 'Beginner',
  },
  {
    id: 4,
    title: 'Kundali Reading & Analysis',
    description: 'Deep dive into birth chart interpretation and planetary combinations.',
    videos: 52,
    duration: '13h 45m',
    price: '₹2,799',
    rating: 4.95,
    category: 'Vedic Astrology',
    level: 'Advanced',
  },
  {
    id: 5,
    title: 'Palmistry: Lines & Mounts Decoded',
    description: 'Read palms like a master and understand what your hands reveal about your destiny.',
    videos: 41,
    duration: '10h 30m',
    price: '₹2,199',
    rating: 4.87,
    category: 'Palmistry',
    level: 'All Levels',
  },
  {
    id: 6,
    title: 'Tarot Card Reading Mastery',
    description: 'Master the art of tarot reading and provide accurate spiritual guidance.',
    videos: 35,
    duration: '8h 45m',
    price: '₹2,599',
    rating: 4.92,
    category: 'Tarot Reading',
    level: 'Advanced',
  },
  {
    id: 7,
    title: 'Ayurvedic Herbs & Remedies',
    description: 'Learn about medicinal herbs and natural remedies for common ailments.',
    videos: 26,
    duration: '6h 20m',
    price: '₹1,999',
    rating: 4.85,
    category: 'Ayurveda',
    level: 'Beginner',
  },
  {
    id: 8,
    title: 'Vastu Shastra for Modern Homes',
    description: 'Apply ancient Vastu principles to modern architecture and interior design.',
    videos: 44,
    duration: '11h 10m',
    price: '₹2,899',
    rating: 4.9,
    category: 'Vastu Shastra',
    level: 'Advanced',
  },
  {
    id: 9,
    title: 'Muhurat & Auspicious Timing',
    description: 'Learn to select the best times for important events and ceremonies.',
    videos: 38,
    duration: '9h 50m',
    price: '₹2,399',
    rating: 4.86,
    category: 'Vedic Astrology',
    level: 'Intermediate',
  },
  {
    id: 10,
    title: 'Gemstone Therapy & Remedies',
    description: 'Understand how gemstones influence your life and which ones to wear.',
    videos: 32,
    duration: '7h 30m',
    price: '₹2,199',
    rating: 4.88,
    category: 'Vedic Astrology',
    level: 'Intermediate',
  },
  {
    id: 11,
    title: 'Chakra Healing & Balance',
    description: 'Learn to balance your energy centers for physical and spiritual wellness.',
    videos: 28,
    duration: '6h 45m',
    price: '₹1,899',
    rating: 4.83,
    category: 'Ayurveda',
    level: 'All Levels',
  },
  {
    id: 12,
    title: 'Face Reading & Physiognomy',
    description: 'Discover personality traits and future through facial features analysis.',
    videos: 33,
    duration: '8h 15m',
    price: '₹2,299',
    rating: 4.79,
    category: 'Palmistry',
    level: 'Intermediate',
  },
]

const categories = ['All', 'Vedic Astrology', 'Numerology', 'Palmistry', 'Tarot Reading', 'Ayurveda', 'Vastu Shastra']
const priceRanges = ['All', 'Under ₹2,000', '₹2,000 - ₹3,000', '₹3,000+']
const durations = ['All', '< 8 hours', '8 - 12 hours', '12+ hours']
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels']
const sortOptions = ['Newest', 'Most Popular', 'Highest Rated', 'Price: Low to High', 'Price: High to Low']

function Courses({ theme }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPrice, setSelectedPrice] = useState('All')
  const [selectedDuration, setSelectedDuration] = useState('All')
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [sortBy, setSortBy] = useState('Newest')
  const coursesPerPage = 6

  // Filter courses
  let filteredCourses = allCourses.filter(course => {
    if (selectedCategory !== 'All' && course.category !== selectedCategory) return false
    if (selectedLevel !== 'All' && course.level !== selectedLevel) return false
    if (selectedPrice !== 'All') {
      const price = parseInt(course.price.replace(/[₹,]/g, ''))
      if (selectedPrice === 'Under ₹2,000' && price >= 2000) return false
      if (selectedPrice === '₹2,000 - ₹3,000' && (price < 2000 || price > 3000)) return false
      if (selectedPrice === '₹3,000+' && price < 3000) return false
    }
    if (selectedDuration !== 'All') {
      const hours = parseFloat(course.duration.split('h')[0])
      if (selectedDuration === '< 8 hours' && hours >= 8) return false
      if (selectedDuration === '8 - 12 hours' && (hours < 8 || hours > 12)) return false
      if (selectedDuration === '12+ hours' && hours < 12) return false
    }
    return true
  })

  // Sort courses
  filteredCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'Highest Rated') return b.rating - a.rating
    if (sortBy === 'Price: Low to High') return parseInt(a.price.replace(/[₹,]/g, '')) - parseInt(b.price.replace(/[₹,]/g, ''))
    if (sortBy === 'Price: High to Low') return parseInt(b.price.replace(/[₹,]/g, '')) - parseInt(a.price.replace(/[₹,]/g, ''))
    return 0
  })

  // Pagination
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage)
  const startIndex = (currentPage - 1) * coursesPerPage
  const paginatedCourses = filteredCourses.slice(startIndex, startIndex + coursesPerPage)

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`courses-page ${theme}`}>
      <header className="page-header">
        <nav className="nav">
          <Link to="/" className="brand">
            <span className="sparkle">✨</span>
            Astra Jyotish
          </Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/courses" className="active">Courses</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </nav>
        <div className="page-hero">
          <h1>Explore All Courses</h1>
          <p>Discover ancient wisdom through expert-led courses</p>
        </div>
      </header>

      <main className="courses-main">
        <div className="courses-layout">
          <aside className="filters-sidebar">
            <h3>Filters</h3>
            
            <div className="filter-group">
              <label>Category</label>
              <select value={selectedCategory} onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1) }}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label>Price</label>
              <select value={selectedPrice} onChange={(e) => { setSelectedPrice(e.target.value); setCurrentPage(1) }}>
                {priceRanges.map(range => <option key={range} value={range}>{range}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label>Duration</label>
              <select value={selectedDuration} onChange={(e) => { setSelectedDuration(e.target.value); setCurrentPage(1) }}>
                {durations.map(dur => <option key={dur} value={dur}>{dur}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label>Level</label>
              <select value={selectedLevel} onChange={(e) => { setSelectedLevel(e.target.value); setCurrentPage(1) }}>
                {levels.map(level => <option key={level} value={level}>{level}</option>)}
              </select>
            </div>

            <button className="clear-filters" onClick={() => {
              setSelectedCategory('All')
              setSelectedPrice('All')
              setSelectedDuration('All')
              setSelectedLevel('All')
              setCurrentPage(1)
            }}>
              Clear All Filters
            </button>
          </aside>

          <div className="courses-content">
            <div className="courses-header">
              <p>Showing {filteredCourses.length} courses</p>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                {sortOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div className="listing-grid">
              {paginatedCourses.map((course) => (
                <article key={course.id} className="listing-card">
                  <div className="thumb" />
                  <div className="listing-body">
                    <div className="listing-header">
                      <div>
                        <p className="pill subtle">{course.category}</p>
                        <h3>{course.title}</h3>
                      </div>
                      <span className="price">{course.price}</span>
                    </div>
                    <p>{course.description}</p>
                    <div className="listing-meta">
                      <span>{course.videos} videos</span>
                      <span>{course.duration}</span>
                      <span>★ {course.rating}</span>
                    </div>
                    <Link to={`/course/${course.id}`} className="secondary btn">View Details</Link>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  onClick={() => handlePageChange(currentPage - 1)} 
                  disabled={currentPage === 1}
                  className="pagination-btn"
                >
                  ‹ Previous
                </button>
                <div className="pagination-numbers">
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1
                    if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                        >
                          {page}
                        </button>
                      )
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="pagination-ellipsis">...</span>
                    }
                    return null
                  })}
                </div>
                <button 
                  onClick={() => handlePageChange(currentPage + 1)} 
                  disabled={currentPage === totalPages}
                  className="pagination-btn"
                >
                  Next ›
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Courses

