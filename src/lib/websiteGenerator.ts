import { Lead } from '@/types'

const categoryColors: Record<string, { primary: string; secondary: string; accent: string }> = {
  Restaurant: { primary: '#dc2626', secondary: '#fef2f2', accent: '#991b1b' },
  'Auto Repair': { primary: '#1d4ed8', secondary: '#eff6ff', accent: '#1e40af' },
  'Hair Salon': { primary: '#7c3aed', secondary: '#f5f3ff', accent: '#6d28d9' },
  Bakery: { primary: '#d97706', secondary: '#fffbeb', accent: '#b45309' },
  'Fitness Center': { primary: '#059669', secondary: '#ecfdf5', accent: '#047857' },
  Dentist: { primary: '#0891b2', secondary: '#ecfeff', accent: '#0e7490' },
  Landscaping: { primary: '#16a34a', secondary: '#f0fdf4', accent: '#15803d' },
  Veterinarian: { primary: '#2563eb', secondary: '#eff6ff', accent: '#1d4ed8' },
  Plumber: { primary: '#0284c7', secondary: '#f0f9ff', accent: '#0369a1' },
  'Yoga Studio': { primary: '#9333ea', secondary: '#faf5ff', accent: '#7e22ce' },
  'Electronics Repair': { primary: '#475569', secondary: '#f8fafc', accent: '#334155' },
  'Bar & Grill': { primary: '#92400e', secondary: '#fffbeb', accent: '#78350f' },
  'Cleaning Service': { primary: '#0e7490', secondary: '#ecfeff', accent: '#155e75' },
  Chiropractor: { primary: '#065f46', secondary: '#ecfdf5', accent: '#064e3b' },
  'Chinese Restaurant': { primary: '#b91c1c', secondary: '#fef2f2', accent: '#991b1b' },
  Electrician: { primary: '#ca8a04', secondary: '#fefce8', accent: '#a16207' },
  Daycare: { primary: '#ec4899', secondary: '#fdf2f8', accent: '#db2777' },
  'Financial Advisor': { primary: '#1e40af', secondary: '#eff6ff', accent: '#1e3a8a' },
  'Tattoo Shop': { primary: '#1c1917', secondary: '#fafaf9', accent: '#292524' },
}

function getColors(category: string) {
  return categoryColors[category] || { primary: '#4f46e5', secondary: '#eef2ff', accent: '#4338ca' }
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    Restaurant: '🍽️',
    'Auto Repair': '🔧',
    'Hair Salon': '✂️',
    Bakery: '🥐',
    'Fitness Center': '💪',
    Dentist: '🦷',
    Landscaping: '🌿',
    Veterinarian: '🐾',
    Plumber: '🔩',
    'Yoga Studio': '🧘',
    'Electronics Repair': '📱',
    'Bar & Grill': '🍺',
    'Cleaning Service': '✨',
    Chiropractor: '🩺',
    'Chinese Restaurant': '🥢',
    Electrician: '⚡',
    Daycare: '👶',
    'Financial Advisor': '📊',
    'Tattoo Shop': '🎨',
  }
  return icons[category] || '🏢'
}

function getServices(category: string): string[] {
  const serviceMap: Record<string, string[]> = {
    Restaurant: ['Dine-In', 'Takeout & Delivery', 'Private Events', 'Catering'],
    'Auto Repair': ['Oil Change', 'Brake Service', 'Engine Repair', 'Tire Rotation'],
    'Hair Salon': ['Haircuts & Styling', 'Color & Highlights', 'Treatments', 'Extensions'],
    Bakery: ['Fresh Breads', 'Custom Cakes', 'Pastries', 'Coffee & Drinks'],
    'Fitness Center': ['Personal Training', 'Group Classes', 'Cardio Equipment', 'Weightlifting'],
    Dentist: ['General Dentistry', 'Cosmetic Dentistry', 'Teeth Whitening', 'Orthodontics'],
    Landscaping: ['Lawn Maintenance', 'Garden Design', 'Tree Trimming', 'Irrigation'],
    Veterinarian: ['Wellness Exams', 'Vaccinations', 'Surgery', 'Emergency Care'],
    Plumber: ['Leak Repair', 'Drain Cleaning', 'Water Heater', 'Pipe Installation'],
    'Yoga Studio': ['Vinyasa Flow', 'Hot Yoga', 'Restorative Yoga', 'Meditation'],
    'Electronics Repair': ['Phone Repair', 'Tablet Repair', 'Laptop Service', 'Screen Replacement'],
    'Bar & Grill': ['Craft Beers', 'Cocktails', 'American Cuisine', 'Live Music'],
    'Cleaning Service': ['Home Cleaning', 'Office Cleaning', 'Deep Cleaning', 'Move-In/Out'],
    Chiropractor: ['Spinal Adjustment', 'Pain Relief', 'Sports Injury', 'Massage Therapy'],
    'Chinese Restaurant': ['Dim Sum', 'Cantonese Cuisine', 'Seafood', 'Vegetarian Options'],
    Electrician: ['Wiring & Rewiring', 'Panel Upgrades', 'Lighting', 'EV Chargers'],
    Daycare: ['Infant Care', 'Toddler Programs', 'After-School', 'Summer Camp'],
    'Financial Advisor': ['Retirement Planning', 'Investment Management', 'Tax Planning', 'Estate Planning'],
    'Tattoo Shop': ['Custom Tattoos', 'Cover-Ups', 'Piercings', 'Consultations'],
  }
  return serviceMap[category] || ['Service 1', 'Service 2', 'Service 3', 'Service 4']
}

export function generateWebsiteHTML(lead: Lead): string {
  const colors = getColors(lead.category)
  const icon = getCategoryIcon(lead.category)
  const services = getServices(lead.category)
  const stars = '★'.repeat(Math.round(lead.rating)) + '☆'.repeat(5 - Math.round(lead.rating))
  const fullAddress = `${lead.address}, ${lead.city}, ${lead.state}`

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${lead.name} - ${lead.category}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; }

  /* NAV */
  nav { background: ${colors.primary}; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }
  nav .logo { color: white; font-size: 1.5rem; font-weight: 800; text-decoration: none; }
  nav ul { list-style: none; display: flex; gap: 2rem; }
  nav ul a { color: rgba(255,255,255,0.9); text-decoration: none; font-weight: 500; transition: color 0.2s; }
  nav ul a:hover { color: white; }

  /* HERO */
  .hero { background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%); color: white; padding: 5rem 2rem; text-align: center; position: relative; overflow: hidden; }
  .hero::before { content: '${icon}'; position: absolute; font-size: 20rem; opacity: 0.05; top: 50%; left: 50%; transform: translate(-50%, -50%); pointer-events: none; }
  .hero h1 { font-size: 3.5rem; font-weight: 900; margin-bottom: 1rem; text-shadow: 0 2px 4px rgba(0,0,0,0.2); }
  .hero p { font-size: 1.25rem; opacity: 0.9; max-width: 600px; margin: 0 auto 1.5rem; }
  .hero .rating { font-size: 1.5rem; margin-bottom: 2rem; }
  .hero .stars { color: #fbbf24; }
  .hero .rating-num { color: rgba(255,255,255,0.9); font-size: 1rem; margin-left: 0.5rem; }
  .btn { display: inline-block; background: white; color: ${colors.primary}; padding: 1rem 2.5rem; border-radius: 50px; font-size: 1.1rem; font-weight: 700; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
  .btn-outline { background: transparent; color: white; border: 2px solid white; margin-left: 1rem; }

  /* ABOUT */
  .section { padding: 5rem 2rem; max-width: 1100px; margin: 0 auto; }
  .section-title { font-size: 2.2rem; font-weight: 800; margin-bottom: 0.75rem; color: ${colors.accent}; }
  .section-sub { color: #6b7280; font-size: 1.1rem; margin-bottom: 3rem; }
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
  .about-text p { font-size: 1.05rem; line-height: 1.8; color: #374151; margin-bottom: 1rem; }
  .about-image { background: linear-gradient(135deg, ${colors.secondary}, ${colors.primary}20); border-radius: 20px; height: 300px; display: flex; align-items: center; justify-content: center; font-size: 8rem; }

  /* STATS */
  .stats-bar { background: ${colors.secondary}; padding: 3rem 2rem; }
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; max-width: 1100px; margin: 0 auto; text-align: center; }
  .stat-num { font-size: 2.5rem; font-weight: 900; color: ${colors.primary}; }
  .stat-label { color: #6b7280; font-size: 0.9rem; margin-top: 0.25rem; }

  /* SERVICES */
  .services-bg { background: #f9fafb; }
  .services-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
  .service-card { background: white; border-radius: 16px; padding: 2rem; border-left: 4px solid ${colors.primary}; box-shadow: 0 2px 10px rgba(0,0,0,0.06); transition: transform 0.2s, box-shadow 0.2s; }
  .service-card:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0,0,0,0.1); }
  .service-card h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 0.5rem; color: #111827; }
  .service-card p { color: #6b7280; line-height: 1.6; }

  /* REVIEWS */
  .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
  .review-card { background: white; border-radius: 16px; padding: 1.75rem; box-shadow: 0 2px 10px rgba(0,0,0,0.06); }
  .review-stars { color: #fbbf24; font-size: 1.1rem; margin-bottom: 0.75rem; }
  .review-text { color: #374151; line-height: 1.6; margin-bottom: 1rem; font-style: italic; }
  .review-author { font-weight: 700; color: #111827; font-size: 0.9rem; }
  .review-date { color: #9ca3af; font-size: 0.8rem; }

  /* CONTACT */
  .contact-bg { background: linear-gradient(135deg, ${colors.primary}, ${colors.accent}); color: white; }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
  .contact-info h2 { font-size: 2rem; font-weight: 800; margin-bottom: 1rem; }
  .contact-info p { opacity: 0.9; line-height: 1.8; margin-bottom: 1.5rem; }
  .contact-detail { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; opacity: 0.95; }
  .contact-icon { font-size: 1.2rem; }
  .contact-form { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: 20px; padding: 2rem; }
  .form-group { margin-bottom: 1.25rem; }
  .form-group label { display: block; color: rgba(255,255,255,0.9); font-size: 0.9rem; font-weight: 600; margin-bottom: 0.4rem; }
  .form-group input, .form-group textarea { width: 100%; padding: 0.75rem 1rem; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); border-radius: 10px; color: white; font-size: 1rem; outline: none; transition: border-color 0.2s; }
  .form-group input::placeholder, .form-group textarea::placeholder { color: rgba(255,255,255,0.6); }
  .form-group input:focus, .form-group textarea:focus { border-color: white; background: rgba(255,255,255,0.2); }
  .form-group textarea { height: 120px; resize: vertical; font-family: inherit; }
  .btn-white { background: white; color: ${colors.primary}; border: none; padding: 0.9rem 2rem; border-radius: 10px; font-size: 1rem; font-weight: 700; cursor: pointer; width: 100%; transition: transform 0.2s; }
  .btn-white:hover { transform: translateY(-1px); }

  /* FOOTER */
  footer { background: #111827; color: #9ca3af; text-align: center; padding: 2rem; font-size: 0.9rem; }
  footer span { color: ${colors.primary}; font-weight: 600; }

  @media (max-width: 768px) {
    .hero h1 { font-size: 2.2rem; }
    .about-grid, .contact-grid { grid-template-columns: 1fr; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .services-grid, .reviews-grid { grid-template-columns: 1fr; }
    nav ul { display: none; }
  }
</style>
</head>
<body>

<nav>
  <a href="#" class="logo">${icon} ${lead.name}</a>
  <ul>
    <li><a href="#about">About</a></li>
    <li><a href="#services">Services</a></li>
    <li><a href="#reviews">Reviews</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>

<div class="hero">
  <h1>${lead.name}</h1>
  <p>${lead.description}</p>
  <div class="rating">
    <span class="stars">${stars}</span>
    <span class="rating-num">${lead.rating} · ${lead.reviewCount} reviews</span>
  </div>
  <a href="#contact" class="btn">Book Appointment</a>
  <a href="tel:${lead.phone}" class="btn btn-outline">Call Us</a>
</div>

<section id="about">
  <div class="section">
    <div class="about-grid">
      <div class="about-text">
        <div class="section-title">About Us</div>
        <div class="section-sub">Your trusted ${lead.category.toLowerCase()} in ${lead.city}</div>
        <p>${lead.description}</p>
        <p>With ${lead.reviewCount}+ satisfied customers and a ${lead.rating}-star rating, we're proud to be one of the top-rated ${lead.category.toLowerCase()} businesses in ${lead.city}, ${lead.state}. Our team is dedicated to providing exceptional service every time.</p>
        <br>
        <a href="#contact" class="btn" style="color:${colors.primary}">Get In Touch →</a>
      </div>
      <div class="about-image">${icon}</div>
    </div>
  </div>
</section>

<div class="stats-bar">
  <div class="stats-grid">
    <div>
      <div class="stat-num">${lead.rating}★</div>
      <div class="stat-label">Average Rating</div>
    </div>
    <div>
      <div class="stat-num">${lead.reviewCount}+</div>
      <div class="stat-label">Happy Customers</div>
    </div>
    <div>
      <div class="stat-num">10+</div>
      <div class="stat-label">Years Experience</div>
    </div>
    <div>
      <div class="stat-num">100%</div>
      <div class="stat-label">Satisfaction Rate</div>
    </div>
  </div>
</div>

<div class="services-bg" id="services">
  <div class="section">
    <div class="section-title">Our Services</div>
    <div class="section-sub">Everything you need, all in one place</div>
    <div class="services-grid">
      ${services
        .map(
          s => `
      <div class="service-card">
        <h3>${s}</h3>
        <p>Professional ${s.toLowerCase()} services tailored to your needs. We use the best techniques and products to deliver outstanding results.</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</div>

<div id="reviews">
  <div class="section">
    <div class="section-title">What Customers Say</div>
    <div class="section-sub">Don't just take our word for it</div>
    <div class="reviews-grid">
      <div class="review-card">
        <div class="review-stars">★★★★★</div>
        <p class="review-text">"Absolutely incredible experience! The team was professional, friendly, and delivered results beyond my expectations. Will definitely be coming back!"</p>
        <div class="review-author">Sarah M.</div>
        <div class="review-date">2 weeks ago</div>
      </div>
      <div class="review-card">
        <div class="review-stars">★★★★★</div>
        <p class="review-text">"Best ${lead.category.toLowerCase()} in ${lead.city}! I've tried many others but nothing compares. The quality and attention to detail is unmatched."</p>
        <div class="review-author">James K.</div>
        <div class="review-date">1 month ago</div>
      </div>
      <div class="review-card">
        <div class="review-stars">★★★★★</div>
        <p class="review-text">"Found this gem through a friend's recommendation and I'm so glad I did. ${lead.reviewCount}+ reviews don't lie — this place is truly exceptional."</p>
        <div class="review-author">Emily R.</div>
        <div class="review-date">3 weeks ago</div>
      </div>
    </div>
  </div>
</div>

<div class="contact-bg" id="contact">
  <div class="section">
    <div class="contact-grid">
      <div class="contact-info">
        <h2>Get In Touch</h2>
        <p>We'd love to hear from you! Reach out to book an appointment, ask a question, or just say hello.</p>
        <div class="contact-detail">
          <span class="contact-icon">📍</span>
          <span>${fullAddress}</span>
        </div>
        <div class="contact-detail">
          <span class="contact-icon">📞</span>
          <span>${lead.phone}</span>
        </div>
        <div class="contact-detail">
          <span class="contact-icon">⏰</span>
          <span>Mon–Sat: 9am – 7pm | Sun: 10am – 5pm</span>
        </div>
        <div class="contact-detail">
          <span class="contact-icon">⭐</span>
          <span>${lead.rating} stars · ${lead.reviewCount} reviews on Google</span>
        </div>
      </div>
      <div class="contact-form">
        <div class="form-group">
          <label>Your Name</label>
          <input type="text" placeholder="John Smith">
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" placeholder="john@example.com">
        </div>
        <div class="form-group">
          <label>Phone Number</label>
          <input type="tel" placeholder="(555) 000-0000">
        </div>
        <div class="form-group">
          <label>Message</label>
          <textarea placeholder="How can we help you?"></textarea>
        </div>
        <button class="btn-white" onclick="alert('Thank you! We will contact you shortly.')">Send Message</button>
      </div>
    </div>
  </div>
</div>

<footer>
  <p>© ${new Date().getFullYear()} <span>${lead.name}</span> · ${fullAddress} · ${lead.phone}</p>
  <p style="margin-top:0.5rem; opacity:0.6; font-size:0.8rem;">Website generated by LeadGen Pro</p>
</footer>

</body>
</html>`
}
