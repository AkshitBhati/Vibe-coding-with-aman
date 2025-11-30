import { useState } from 'react'
import './App.css'

// Import images
import logoImg from './assets/logo.png'
import studentImg from './assets/student.png'
import avatar1 from './assets/avatar1.png'
import avatar2 from './assets/avatar2.png'
import avatar3 from './assets/avatar3.png'
import avatar4 from './assets/avatar4.png'
import studentsLearning from './assets/students-learning.png'
import studentLife from './assets/student-life.png'
import facility1 from './assets/facility1.png'
import facility2 from './assets/facility2.png'
import facility3 from './assets/facility3.png'
import facility4 from './assets/facility4.png'
import facility5 from './assets/facility5.png'
import facility6 from './assets/facility6.png'
import facility7 from './assets/facility7.png'

// Icons
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

const HamburgerIcon = ({ isOpen }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {isOpen ? (
      <>
        <path d="M18 6L6 18" />
        <path d="M6 6l12 12" />
      </>
    ) : (
      <>
        <path d="M3 12h18" />
        <path d="M3 6h18" />
        <path d="M3 18h18" />
      </>
    )}
  </svg>
)

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const BellIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M12 22c1.1 0 2-.9 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
  </svg>
)

const ShieldIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
)

const BookIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
)

const MonitorIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
)

const FlaskIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M9 3h6v5.586a1 1 0 0 0 .293.707l4.414 4.414A2 2 0 0 1 20 15.414V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.586a2 2 0 0 1 .293-1.707l4.414-4.414A1 1 0 0 0 9 8.586V3z"/>
  </svg>
)

const LibraryIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    <path d="M8 7h8"/><path d="M8 11h6"/>
  </svg>
)

const UsersIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const CheckShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>
  </svg>
)

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
)

const StarIcon = ({ filled }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#f59e0b" : "none"} stroke="#f59e0b" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
)

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header-pill">
        <div className="logo-section">
          <img src={logoImg} alt="St. Wilfred's School" className="logo-img" />
        </div>
        
        <nav className={`nav-menu ${isMenuOpen ? 'nav-open' : ''}`}>
          <a href="#about" className="nav-link" onClick={closeMenu}>About</a>
          <a href="#facilities" className="nav-link" onClick={closeMenu}>Facilities</a>
          <a href="#academics" className="nav-link" onClick={closeMenu}>Academics</a>
          <a href="#process" className="nav-link" onClick={closeMenu}>Process</a>
          <button className="enquire-btn mobile-enquire">Enquire Now</button>
        </nav>
        
        <button className="enquire-btn desktop-enquire">Enquire Now</button>
        
        <button className="hamburger-btn" onClick={toggleMenu} aria-label="Toggle menu">
          <HamburgerIcon isOpen={isMenuOpen} />
        </button>
      </div>
      
      {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
    </header>
  )
}

// Hero Section
const HeroSection = () => {
  const [formData, setFormData] = useState({ parentName: '', mobileNumber: '', grade: '' })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })
  const handleSubmit = (e) => { e.preventDefault(); console.log('Form submitted:', formData) }

  return (
    <section className="hero-section">
      <div className="grid-lines"></div>
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="admission-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">ADMISSIONS OPEN FOR 2025-26</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-regular">Where </span>
            <span className="title-gradient">Excellence</span>
            <br />
            <span className="title-regular">Begins</span>
          </h1>
          
          <p className="hero-description">
            Providing a nurturing, disciplined and future-ready learning<br />
            environment for every child in Thane & Mira Road.
          </p>
          
          <div className="hero-buttons">
            <button className="btn-outline">
              Book a Campus Visit
              <ArrowRight />
            </button>
            <button className="btn-primary">Secure Your Seat</button>
          </div>
          
          <div className="trusted-section">
            <div className="avatar-group">
              <img src={avatar1} alt="Parent" className="avatar" />
              <img src={avatar2} alt="Parent" className="avatar" />
              <img src={avatar3} alt="Parent" className="avatar" />
              <img src={avatar4} alt="Parent" className="avatar" />
            </div>
            <div className="trusted-text">
              <span className="trusted-title">Trusted by Parents</span>
              <span className="trusted-subtitle">Across Thane & Mira Road</span>
            </div>
          </div>
        </div>
        
        <div className="student-container">
          <img src={studentImg} alt="Student" className="student-img" />
        </div>
        
        <div className="brochure-form">
          <div className="form-header">
            <h3 className="form-title">Get Your Brochure</h3>
            <p className="form-subtitle">Fill the details below to start your application.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="form-container">
            <div className="form-group">
              <label className="form-label">PARENT'S NAME</label>
              <input type="text" name="parentName" className="form-input" placeholder="Enter full name" value={formData.parentName} onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label className="form-label">MOBILE NUMBER</label>
              <input type="tel" name="mobileNumber" className="form-input" placeholder="+91-00000 00000" value={formData.mobileNumber} onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label className="form-label">GRADE</label>
              <select name="grade" className="form-select" value={formData.grade} onChange={handleChange}>
                <option value="">Select Grade</option>
                <option value="nursery">Nursery</option>
                <option value="kg">Kindergarten</option>
                {[1,2,3,4,5,6,7,8,9].map(g => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>
            
            <button type="submit" className="submit-btn">Request Call Back</button>
          </form>
        </div>
      </div>
      
      <div className="blue-square"></div>
    </section>
  )
}

// Sticky CTA Bar
const StickyCTA = () => (
  <div className="sticky-cta">
    <div className="sticky-container">
      <div className="sticky-info">
        <BellIcon />
        <div className="sticky-text">
          <span className="sticky-title">Admissions Open for 2025-26</span>
          <span className="sticky-subtitle">Limited seats available for Nursery to Grade 9. Secure your spot today!</span>
        </div>
      </div>
      
      <div className="sticky-buttons">
        <button className="sticky-btn-outline">
          <PhoneIcon />
          Call Us
        </button>
        <button className="sticky-btn-primary">
          Apply Now
          <ArrowRight />
        </button>
      </div>
    </div>
  </div>
)

// About Section
const AboutSection = () => (
  <section className="about-section" id="about">
    <div className="about-container">
      <div className="about-image">
        <img src={studentsLearning} alt="Students Learning" />
      </div>
      
      <div className="about-content">
        <span className="section-label">Our Philosophy</span>
        <h2 className="section-title">Building More Than Just<br />Academic Results</h2>
        
        <p className="about-text">
          St. Wilfred's School is one of the most trusted names in education in Thane & Mira Road.
          We believe every child is unique, and our mission is to guide them towards academic
          excellence, strong values, confidence and leadership.
        </p>
        
        <p className="about-text">
          We offer a safe, caring and stimulating environment where students grow not only in
          knowledge, but also in character, creativity and responsibility.
        </p>
        
        <div className="about-features">
          <div className="about-feature">
            <CheckShieldIcon />
            <div>
              <strong>Safe Campus</strong>
              <span>CCTV monitored secure environment.</span>
            </div>
          </div>
          <div className="about-feature">
            <HeartIcon />
            <div>
              <strong>Value Based</strong>
              <span>Focus on ethics and empathy.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

// Why Choose Us Section
const WhyChooseSection = () => {
  const features = [
    { icon: <BookIcon />, title: 'CBSE Curriculum', desc: 'Structured academic excellence following national standards.' },
    { icon: <MonitorIcon />, title: 'Smart Classrooms', desc: 'Tech-enabled interactive learning environments.' },
    { icon: <FlaskIcon />, title: 'Modern Labs', desc: 'Advanced Science & Computer laboratories.' },
    { icon: <LibraryIcon />, title: 'Well-Stocked Library', desc: 'Vast resources for curious minds.' },
    { icon: <UsersIcon />, title: 'Experienced Faculty', desc: 'Dedicated, qualified and trained teachers.' },
    { icon: <ShieldIcon />, title: 'Safe Campus', desc: 'Secure and disciplined environment for all.' },
  ]

  return (
    <section className="why-section">
      <div className="why-container">
        <div className="why-header">
          <span className="section-label amber">Why Choose Us</span>
          <h2 className="section-title center">Why Parents Trust St. Wilfred's</h2>
          <p className="section-subtitle">We provide a comprehensive ecosystem for your child's holistic development.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
        
        {/* Learning Section */}
        <div className="learning-section">
          <div className="learning-content">
            <h2 className="learning-title">Learning That Prepares<br />Students For Real Life</h2>
            <p className="learning-text">
              At St. Wilfred's, learning goes beyond textbooks. Our activity-based and
              student-centric approach ensures that children develop problem-solving
              skills, creativity, communication and confidence — all essential for success in
              the 21st century.
            </p>
            <p className="learning-text">
              We integrate academics with co-curricular and extracurricular activities to
              create balanced, confident and future-ready individuals.
            </p>
            <button className="btn-amber">Discover Our Method</button>
          </div>
          <div className="learning-image"></div>
        </div>
      </div>
    </section>
  )
}

// Facilities Section
const FacilitiesSection = () => {
  const facilities = [
    { img: facility1, title: 'Smart Classrooms', desc: 'Interactive learning with digital aids.' },
    { img: facility2, title: 'Fully Equipped Laboratories', desc: '' },
    { img: facility3, title: 'Library & Reading Zones', desc: '' },
    { img: facility4, title: 'Sports & Physical Education Areas', desc: '' },
  ]
  
  const facilities2 = [
    { img: facility5, title: 'Safe Transport Facilities', desc: '' },
    { img: facility6, title: 'Art, Music & Creative Spaces', desc: '' },
    { img: facility7, title: 'Trained Faculty & Support Staff', desc: '' },
  ]

  return (
    <section className="facilities-section" id="facilities">
      <div className="facilities-container">
        <div className="facilities-header">
          <div>
            <h2 className="section-title">A Campus Designed For Growth</h2>
            <p className="section-subtitle left">A space where students feel inspired, safe and motivated to learn every day.</p>
          </div>
          <button className="btn-link">View All Facilities <ArrowRight /></button>
        </div>
        
        <div className="facilities-grid">
          <div className="facilities-row">
            {facilities.map((f, i) => (
              <div key={i} className={`facility-card ${i === 0 ? 'small' : i === 1 ? 'medium' : i === 3 ? 'large' : ''}`}>
                <img src={f.img} alt={f.title} />
                <div className="facility-overlay">
                  <h4>{f.title}</h4>
                  {f.desc && <p>{f.desc}</p>}
                </div>
              </div>
            ))}
          </div>
          <div className="facilities-row">
            {facilities2.map((f, i) => (
              <div key={i} className={`facility-card ${i === 1 ? 'wide' : ''}`}>
                <img src={f.img} alt={f.title} />
                <div className="facility-overlay">
                  <h4>{f.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Life at School Section
const LifeSection = () => (
  <section className="life-section">
    <div className="life-container">
      <div className="life-content">
        <h2 className="section-title">Life at St. Wilfred's</h2>
        <p className="life-text">
          Students at St. Wilfred's experience a vibrant and engaging school life. From academic
          activities to cultural events, sports competitions and leadership programs - every child is
          given an opportunity to explore their talents and discover their true potential.
        </p>
        
        <div className="life-tags">
          <span className="tag">Leadership</span>
          <span className="tag">Sports</span>
          <span className="tag">Culture</span>
        </div>
        
        <div className="life-quote">
          "We focus on building confidence, teamwork, discipline and independent thinking in every student."
        </div>
      </div>
      
      <div className="life-image">
        <img src={studentLife} alt="Student Life" />
      </div>
    </div>
    
    {/* CTA Banner */}
    <div className="cta-banner">
      <div className="cta-glow"></div>
      <span className="cta-label">Limited Seats Available</span>
      <h2 className="cta-title">Secure Your Child's Future</h2>
      <p className="cta-text">
        Secure your child's place in one of the best schools in Thane & Mira Road.<br />
        Give them a strong foundation for a bright, confident future.
      </p>
      <div className="cta-buttons">
        <button className="btn-amber">Apply for Admission</button>
        <button className="btn-glass">Book Campus Tour</button>
      </div>
    </div>
  </section>
)

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    { name: 'Mr. Chatterjee', role: 'Parent of a Kindergarten Student', text: 'Enrolling my daughter at St. Wilfred\'s has been life-changing. The teachers truly care, the campus is very safe, and the emphasis on character is wonderful.' },
    { name: 'Ms. Patel', role: 'Parent of a Grade 5 Student', text: 'Enrolling my son at St. Wilfred\'s has been a blessing. The teachers are so supportive, the campus is secure, and the values they teach are outstanding.' },
    { name: 'Mr. Nair', role: 'Parent of a Grade 1 Student', text: 'Sending my child to St. Wilfred\'s was the right choice. The teachers are so kind, the campus is well-secured, and the importance of values is amazing.' },
    { name: 'Mrs. Kapoor', role: 'Parent of a Grade 4 Student', text: 'I am so glad I chose St. Wilfred\'s for my child. The teachers are so patient, the campus is very safe, and the focus on values is truly impressive.' },
    { name: 'Mr. Kumar', role: 'Parent of a Grade 2 Student', text: 'I am so happy that I chose St. Wilfred\'s for my child. The teachers are so helpful, the campus is secure, and the values they teach are wonderful.' },
    { name: 'Ms. Sharma', role: 'Parent of a Pre-K Student', text: 'I am so grateful that I chose St. Wilfred\'s for my child. The teachers are so kind, the campus is safe, and the focus on values is exceptional.' },
  ]

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="section-title center">What Parents Say</h2>
        
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">
                {[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= 4} />)}
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-divider"></div>
              <div className="testimonial-author">
                <div className="author-avatar"></div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Admission Process Section
const AdmissionSection = () => {
  const steps = [
    { num: '01', title: 'Enquiry', desc: 'Fill out the online form or visit our campus to collect the brochure.', link: 'Apply Online' },
    { num: '02', title: 'Interaction', desc: 'Student interaction and campus tour to understand our facilities.', link: 'Book Visit' },
    { num: '03', title: 'Admission', desc: 'Submit documents, pay fees and secure your child\'s future.', link: 'Final Step', isGreen: true },
  ]

  return (
    <section className="admission-section" id="process">
      <div className="admission-container">
        <div className="admission-header">
          <h2 className="section-title center">How To Get Admission</h2>
          <p className="section-subtitle">Simple 3-step process to join our family.</p>
        </div>
        
        <div className="steps-grid">
          {steps.map((step, i) => (
            <div key={i} className="step-card">
              <span className="step-num">{step.num}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
              <button className={`step-link ${step.isGreen ? 'green' : ''}`}>{step.link}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer
const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-brand">
        <div className="footer-logo">
          <img src={logoImg} alt="St. Wilfred's School" />
        </div>
        <p>Providing a nurturing environment where excellence begins. Join our community today.</p>
      </div>
      
      <div className="footer-column">
        <h4>Contact Us</h4>
        <div className="footer-contact">
          <span><LocationIcon /> Mira Road, Thane</span>
          <span><PhoneIcon /> +91-9057445744</span>
          <span><MailIcon /> backoffice.stwilfredsschoolmr@gmail.com</span>
        </div>
      </div>
      
      <div className="footer-column">
        <h4>Quick Links</h4>
        <nav className="footer-links">
          <a href="#about">About Us</a>
          <a href="#academics">Academics</a>
          <a href="#facilities">Campus Facilities</a>
          <a href="#process">Admission Process</a>
        </nav>
      </div>
      
      <div className="footer-column">
        <h4>Locate Us</h4>
        <div className="footer-map"></div>
      </div>
    </div>
    
    <div className="footer-bottom">
      <span>© 2025 St. Wilfred's School. All Rights Reserved.</span>
      <span>Design & Developed By Mediagarh</span>
    </div>
  </footer>
)

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <HeroSection />
        <StickyCTA />
        <AboutSection />
        <WhyChooseSection />
        <FacilitiesSection />
        <LifeSection />
        <TestimonialsSection />
        <AdmissionSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
