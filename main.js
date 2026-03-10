// ===== DATA =====
const properties = [
  {
    id: 1, title: "Prestige Lakeside Habitat", location: "Whitefield, Bangalore",
    price: "₹1.2 Cr", priceNum: 12000000, type: "Apartment", status: "new",
    beds: 3, baths: 2, area: "1850 sqft", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    city: "Bangalore", builder: "Prestige Group",
    desc: "A world-class residential project featuring modern amenities, lush landscaping, and premium finishes in the heart of Whitefield.",
    amenities: ["Swimming Pool","Gym","Clubhouse","Children's Play Area","Jogging Track","24/7 Security","Power Backup","Covered Parking"],
    gallery: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80","https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80"]
  },
  {
    id: 2, title: "Brigade Exotica", location: "Old Madras Road, Bangalore",
    price: "₹2.8 Cr", priceNum: 28000000, type: "Apartment", status: "luxury",
    beds: 4, baths: 3, area: "3200 sqft", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    city: "Bangalore", builder: "Brigade Group",
    desc: "Ultra-premium luxury apartments with panoramic views, butler service and world-class amenities.",
    amenities: ["Infinity Pool","Spa & Wellness","Concierge","Home Theater","Wine Cellar","EV Charging","Landscaped Gardens","Business Lounge"],
    gallery: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80","https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80"]
  },
  {
    id: 3, title: "Sobha Hartland Villas", location: "Sarjapur Road, Bangalore",
    price: "₹4.5 Cr", priceNum: 45000000, type: "Villa", status: "upcoming",
    beds: 5, baths: 4, area: "4800 sqft", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    city: "Bangalore", builder: "Sobha Ltd",
    desc: "Exclusive gated community villas with private pools, landscaped gardens and smart home automation.",
    amenities: ["Private Pool","Smart Home","4-Car Garage","Jacuzzi","Rooftop Terrace","Private Garden","Solar Power","Home Office"],
    gallery: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80"]
  },
  {
    id: 4, title: "Godrej Reflections", location: "Kokapet, Hyderabad",
    price: "₹98 L", priceNum: 9800000, type: "Apartment", status: "prelaunch",
    beds: 2, baths: 2, area: "1240 sqft", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    city: "Hyderabad", builder: "Godrej Properties",
    desc: "Contemporary 2&3 BHK apartments with stunning vistas over Hyderabad's financial district.",
    amenities: ["Swimming Pool","Gym","Party Hall","Children's Area","Security","Parking","Generator","Wi-Fi Campus"],
    gallery: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80"]
  },
  {
    id: 5, title: "Puravankara Plots - Nandi Hills", location: "Nandi Hills, Bangalore",
    price: "₹45 L", priceNum: 4500000, type: "Plot", status: "new",
    beds: 0, baths: 0, area: "2400 sqft", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
    city: "Bangalore", builder: "Puravankara",
    desc: "Premium plots in a gated plotted development at the foothills of Nandi Hills. Clear titles, all utilities.",
    amenities: ["Gated Community","Tar Roads","Underground Utilities","Parks","Clubhouse","Water Harvesting","Street Lights","Security"],
    gallery: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80"]
  },
  {
    id: 6, title: "Mahindra Windchimes", location: "Arekere, Bannerghatta Road",
    price: "₹1.6 Cr", priceNum: 16000000, type: "Apartment", status: "luxury",
    beds: 3, baths: 3, area: "2100 sqft", img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80",
    city: "Bangalore", builder: "Mahindra Lifespaces",
    desc: "Luxury 3BHK apartments surrounded by 12 acres of landscaped greenery with best-in-class clubhouse.",
    amenities: ["Olympic Pool","Sports Courts","Amphitheatre","Pet Park","Sky Lounge","Creche","Retail Shops","Café"],
    gallery: ["https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80"]
  },
  {
    id: 7, title: "Shapoorji Pallonji Selezione", location: "Hinjewadi, Pune",
    price: "₹88 L", priceNum: 8800000, type: "Apartment", status: "upcoming",
    beds: 2, baths: 2, area: "1100 sqft", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    city: "Pune", builder: "Shapoorji Pallonji",
    desc: "Premium 2 & 3 BHK residences designed for the modern working professional near IT hubs.",
    amenities: ["Rooftop Pool","Co-working Space","Gym","Yoga Studio","EV Charging","Indoor Games","Grocery","Café"],
    gallery: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80"]
  },
  {
    id: 8, title: "DLF The Arbour", location: "Sector 63, Gurgaon",
    price: "₹5.2 Cr", priceNum: 52000000, type: "Apartment", status: "luxury",
    beds: 4, baths: 4, area: "3600 sqft", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    city: "Mumbai Region", builder: "DLF Ltd",
    desc: "Ultra-luxury 4BHK residences with private terraces and penthouses offering 360° city views.",
    amenities: ["Sky Pool","Concierge","Private Theatre","Wine Cellar","Golf Simulator","Spa","Helipad","Butler Service"],
    gallery: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80","https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80"]
  },
];

const cities = [
  { name: "Bangalore", count: "2,340+", img: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=400&q=80" },
  { name: "Hyderabad", count: "1,180+", img: "https://images.unsplash.com/photo-1609230001449-c2f2a1a2e5ef?w=400&q=80" },
  { name: "Mumbai", count: "3,420+", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&q=80" },
  { name: "Pune", count: "980+", img: "https://images.unsplash.com/photo-1591017403286-fd8493524e1e?w=400&q=80" },
  { name: "Chennai", count: "870+", img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&q=80" },
  { name: "Goa", count: "340+", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80" },
];

const testimonials = [
  {
    name: "Ananya Sharma", role: "Purchased 3BHK in Whitefield",
    text: "HomzNest made my property search incredibly smooth. Their advisors were knowledgeable and helped me find my dream home within budget. The site walk-throughs and documentation support were excellent!",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&q=80",
    rating: 5
  },
  {
    name: "Rajesh Kumar", role: "Invested in Hyderabad Plots",
    text: "I was skeptical at first, but the team at HomzNest guided me through every step of the investment process. Got a great deal on a plot near HITECH City. Returns have been outstanding.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5
  },
  {
    name: "Priya Menon", role: "NRI buyer, Purchased in Bangalore",
    text: "As an NRI, purchasing property in India seemed daunting. HomzNest's NRI support team handled everything remotely. Power of attorney process, registry, everything was seamless.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5
  },
];

// ===== STATE =====
let currentPage = 'home';
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
let currentFilter = 'all';
let testimonialIndex = 0;
let testimonialInterval;

// ===== NAVIGATION =====
function navigateTo(page, propertyId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    currentPage = page;
  }
  if (page === 'detail' && propertyId !== undefined) {
    renderPropertyDetail(propertyId);
  }
  if (page === 'listings') {
    renderListings();
  }
  // Update active nav
  document.querySelectorAll('.nav-link-item').forEach(a => {
    a.classList.remove('active');
    if (a.dataset.page === page) a.classList.add('active');
  });
  closeMobileNav();
  initFadeIn();
}

// ===== RENDER PROPERTY CARDS =====
function createPropertyCard(prop, delay = 0) {
  const isWishlisted = wishlist.includes(prop.id);
  const badgeMap = { new: 'badge-new', luxury: 'badge-luxury', upcoming: 'badge-upcoming', prelaunch: 'badge-prelaunch' };
  const badgeLabel = { new: 'New Launch', luxury: 'Luxury', upcoming: 'Upcoming', prelaunch: 'Pre-Launch' };

  return `
    <div class="property-card fade-in fade-in-delay-${delay}" onclick="navigateTo('detail', ${prop.id})">
      <div class="card-image">
        <img src="${prop.img}" alt="${prop.title}" loading="lazy">
        <span class="card-badge ${badgeMap[prop.status]}">${badgeLabel[prop.status]}</span>
        <button class="card-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(event, ${prop.id})" title="Save">
          ${isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="card-body">
        <h3>${prop.title}</h3>
        <div class="card-location">
          <svg width="12" height="14" viewBox="0 0 12 14" fill="none"><path d="M6 0C3.794 0 2 1.794 2 4c0 3.5 4 9 4 9s4-5.5 4-9c0-2.206-1.794-4-4-4z" fill="#6b7280"/></svg>
          ${prop.location}
        </div>
        <div class="card-features">
          ${prop.type !== 'Plot' ? `
          <div class="card-feature">🛏 <span>${prop.beds} Beds</span></div>
          <div class="card-feature">🛁 <span>${prop.baths} Baths</span></div>` : ''}
          <div class="card-feature">📐 <span>${prop.area}</span></div>
          <div class="card-feature">🏢 <span>${prop.type}</span></div>
        </div>
        <div class="card-footer">
          <div>
            <div class="card-price">${prop.price} <span>onwards</span></div>
          </div>
          <button class="btn-card" onclick="event.stopPropagation();openEnquiry(${prop.id})">Enquire</button>
        </div>
      </div>
    </div>
  `;
}

// ===== HOME PAGE =====
function renderHome() {
  // Featured properties
  const featuredProps = properties.slice(0, 6);
  document.getElementById('featured-properties').innerHTML = featuredProps.map((p, i) => createPropertyCard(p, (i % 4) + 1)).join('');

  // Cities
  document.getElementById('cities-grid').innerHTML = cities.map((c, i) => `
    <div class="city-card fade-in fade-in-delay-${(i % 4) + 1}" onclick="filterByCity('${c.name}')">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="city-card-overlay">
        <h3>${c.name}</h3>
        <p>${c.count} properties</p>
      </div>
    </div>
  `).join('');
}

function filterProperties(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.filter === filter);
  });
  let filtered = filter === 'all' ? properties :
    filter === 'apartment' ? properties.filter(p => p.type === 'Apartment') :
    filter === 'villa' ? properties.filter(p => p.type === 'Villa') :
    filter === 'plot' ? properties.filter(p => p.type === 'Plot') :
    filter === 'luxury' ? properties.filter(p => p.status === 'luxury') :
    properties;

  document.getElementById('featured-properties').innerHTML = filtered.map((p, i) => createPropertyCard(p, (i % 4) + 1)).join('');
  initFadeIn();
}

function filterByCity(city) {
  navigateTo('listings');
  setTimeout(() => {
    const select = document.getElementById('filter-city');
    if (select) { select.value = city; applyFilters(); }
  }, 100);
}

// ===== LISTINGS PAGE =====
function renderListings(filtered = properties) {
  document.getElementById('listings-count').textContent = filtered.length;
  document.getElementById('listings-grid').innerHTML = filtered.map((p, i) => createPropertyCard(p, (i % 4) + 1)).join('');
  initFadeIn();
}

function applyFilters() {
  const city = document.getElementById('filter-city')?.value || 'all';
  const type = document.getElementById('filter-type')?.value || 'all';
  const budget = document.getElementById('filter-budget')?.value || 'all';
  const sort = document.getElementById('sort-select')?.value || 'default';

  let filtered = [...properties];
  if (city !== 'all') filtered = filtered.filter(p => p.city === city);
  if (type !== 'all') filtered = filtered.filter(p => p.type === type);
  if (budget === 'under50') filtered = filtered.filter(p => p.priceNum < 5000000);
  if (budget === '50-1cr') filtered = filtered.filter(p => p.priceNum >= 5000000 && p.priceNum < 10000000);
  if (budget === '1cr-2cr') filtered = filtered.filter(p => p.priceNum >= 10000000 && p.priceNum < 20000000);
  if (budget === 'above2cr') filtered = filtered.filter(p => p.priceNum >= 20000000);

  if (sort === 'price-asc') filtered.sort((a, b) => a.priceNum - b.priceNum);
  if (sort === 'price-desc') filtered.sort((a, b) => b.priceNum - a.priceNum);

  renderListings(filtered);
}

// ===== PROPERTY DETAIL =====
function renderPropertyDetail(id) {
  const prop = properties.find(p => p.id === id);
  if (!prop) return;

  const detail = document.getElementById('property-detail-content');
  const isWishlisted = wishlist.includes(prop.id);
  const badgeMap = { new: 'badge-new', luxury: 'badge-luxury', upcoming: 'badge-upcoming', prelaunch: 'badge-prelaunch' };
  const badgeLabel = { new: 'New Launch', luxury: 'Luxury', upcoming: 'Upcoming', prelaunch: 'Pre-Launch' };

  detail.innerHTML = `
    <div class="container">
      <button onclick="navigateTo('listings')" style="display:flex;align-items:center;gap:8px;padding:10px 18px;background:white;border:1.5px solid var(--border);border-radius:var(--radius-sm);cursor:pointer;margin-bottom:24px;font-family:'DM Sans',sans-serif;font-size:0.9rem;font-weight:500;transition:var(--transition);" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--border)'">
        ← Back to Listings
      </button>

      <div class="detail-gallery">
        ${prop.gallery.map((img, i) => `<img src="${img}" alt="${prop.title} ${i+1}" class="${i === 0 ? 'main-img' : ''}" onclick="openImageModal('${img}')">`).join('')}
      </div>

      <div class="detail-layout">
        <div class="detail-info">
          <div class="detail-badges">
            <span class="card-badge ${badgeMap[prop.status]}" style="position:static;">${badgeLabel[prop.status]}</span>
            <span class="card-badge badge-new" style="position:static;background:rgba(26,60,94,0.1);color:var(--primary);">${prop.type}</span>
          </div>
          <h1>${prop.title}</h1>
          <div class="detail-location">
            <svg width="14" height="16" viewBox="0 0 12 14" fill="none"><path d="M6 0C3.794 0 2 1.794 2 4c0 3.5 4 9 4 9s4-5.5 4-9c0-2.206-1.794-4-4-4z" fill="#6b7280"/></svg>
            ${prop.location}
          </div>
          <div class="detail-price">${prop.price} <span>onwards</span></div>

          ${prop.type !== 'Plot' ? `
          <div class="detail-overview">
            <div class="overview-item"><div class="oi-icon">🛏</div><span class="oi-value">${prop.beds}</span><span class="oi-label">Bedrooms</span></div>
            <div class="overview-item"><div class="oi-icon">🛁</div><span class="oi-value">${prop.baths}</span><span class="oi-label">Bathrooms</span></div>
            <div class="overview-item"><div class="oi-icon">📐</div><span class="oi-value">${prop.area}</span><span class="oi-label">Carpet Area</span></div>
            <div class="overview-item"><div class="oi-icon">🏢</div><span class="oi-value">${prop.builder}</span><span class="oi-label">Builder</span></div>
          </div>` : `
          <div class="detail-overview">
            <div class="overview-item"><div class="oi-icon">📐</div><span class="oi-value">${prop.area}</span><span class="oi-label">Plot Area</span></div>
            <div class="overview-item"><div class="oi-icon">🏗</div><span class="oi-value">${prop.builder}</span><span class="oi-label">Developer</span></div>
          </div>`}

          <div class="detail-section">
            <h3>About this Property</h3>
            <p style="color:var(--text-muted);line-height:1.75;font-size:0.95rem;">${prop.desc}</p>
          </div>

          <div class="detail-section">
            <h3>Amenities & Features</h3>
            <div class="amenities-grid">
              ${prop.amenities.map(a => `
                <div class="amenity-item">
                  <span class="amenity-icon">✓</span>
                  ${a}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="detail-section">
            <h3>Location Highlights</h3>
            <div class="amenities-grid">
              ${['Near Metro Station','Shopping Mall - 1.5km','Schools Nearby','Hospital - 2km','IT Hub - 5km','Airport - 18km'].map(a => `
                <div class="amenity-item"><span class="amenity-icon">📍</span>${a}</div>
              `).join('')}
            </div>
          </div>
        </div>

        <div>
          <div class="enquiry-card">
            <div class="enquiry-header">
              <h3>Get a Callback</h3>
              <p>Our advisor will contact you shortly</p>
            </div>
            <div class="enquiry-body">
              <div class="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" id="eq-name">
              </div>
              <div class="form-group">
                <label>Mobile Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" id="eq-phone">
              </div>
              <div class="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="your@email.com" id="eq-email">
              </div>
              <div class="form-group">
                <label>Budget Range</label>
                <select id="eq-budget">
                  <option>Select your budget</option>
                  <option>Under ₹50 Lakhs</option>
                  <option>₹50L - ₹1 Crore</option>
                  <option>₹1Cr - ₹2 Crore</option>
                  <option>Above ₹2 Crore</option>
                </select>
              </div>
              <button class="btn-enquire" onclick="submitEnquiry()">Request Callback 📞</button>
              <button class="btn-whatsapp" onclick="openWhatsApp()">💬 Chat on WhatsApp</button>
              <button style="width:100%;padding:10px;background:transparent;border:1.5px solid var(--border);border-radius:var(--radius-sm);font-family:'DM Sans',sans-serif;font-size:0.875rem;cursor:pointer;margin-top:10px;transition:var(--transition);display:flex;align-items:center;justify-content:center;gap:6px;" onclick="toggleWishlist(event, ${prop.id})" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--border)'">
                ${isWishlisted ? '❤️ Saved to Wishlist' : '🤍 Save to Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== TESTIMONIALS SLIDER =====
function renderTestimonials() {
  const track = document.getElementById('testimonials-track');
  if (!track) return;
  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-avatar"><img src="${t.avatar}" alt="${t.name}"></div>
      <div class="testimonial-text">
        <div class="stars">${'★'.repeat(t.rating)}</div>
        <blockquote>${t.text}</blockquote>
        <div class="testimonial-author">${t.name}</div>
        <div class="testimonial-role">${t.role}</div>
      </div>
    </div>
  `).join('');

  const dots = document.getElementById('testimonial-dots');
  if (dots) {
    dots.innerHTML = testimonials.map((_, i) => `
      <button class="slider-dot ${i === 0 ? 'active' : ''}" onclick="goToTestimonial(${i})"></button>
    `).join('');
  }
  startTestimonialAuto();
}

function goToTestimonial(idx) {
  testimonialIndex = idx;
  const track = document.getElementById('testimonials-track');
  if (track) track.style.transform = `translateX(-${idx * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

function startTestimonialAuto() {
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    goToTestimonial(testimonialIndex);
  }, 5000);
}

// ===== WISHLIST =====
function toggleWishlist(e, id) {
  e.stopPropagation();
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'default');
  } else {
    wishlist.push(id);
    showToast('❤️ Added to wishlist!', 'success');
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  // Re-render current view
  if (currentPage === 'home') renderHome();
  if (currentPage === 'listings') applyFilters();
  if (currentPage === 'detail') renderPropertyDetail(id);
}

// ===== ENQUIRY MODAL =====
function openEnquiry(id) {
  const modal = document.getElementById('enquiry-modal');
  if (modal) {
    modal.classList.add('open');
    const prop = properties.find(p => p.id === id);
    const title = modal.querySelector('#modal-prop-title');
    if (title && prop) title.textContent = prop.title;
  }
}
function closeModal() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
}

function submitEnquiry() {
  const name = document.getElementById('eq-name')?.value || document.getElementById('modal-name')?.value;
  const phone = document.getElementById('eq-phone')?.value || document.getElementById('modal-phone')?.value;
  if (!name || !phone) { showToast('Please fill required fields', 'error'); return; }
  closeModal();
  showToast('✅ Enquiry submitted! We\'ll call you soon.', 'success');
  // Reset form fields
  ['eq-name','eq-phone','eq-email','eq-budget','modal-name','modal-phone','modal-email'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

function openWhatsApp() {
  window.open('https://wa.me/919590144144?text=Hi! I\'m interested in a property on HomzNest. Please assist me.', '_blank');
}

// ===== IMAGE MODAL =====
function openImageModal(src) {
  const modal = document.getElementById('image-modal');
  const img = document.getElementById('modal-image');
  if (modal && img) { img.src = src; modal.classList.add('open'); }
}

// ===== SEARCH =====
function handleSearch() {
  const query = document.getElementById('search-input')?.value?.toLowerCase();
  const city = document.getElementById('search-city')?.value;
  const type = document.getElementById('search-type')?.value;
  navigateTo('listings');
  setTimeout(() => {
    if (city && city !== 'all') { const sel = document.getElementById('filter-city'); if (sel) sel.value = city; }
    if (type && type !== 'all') { const sel = document.getElementById('filter-type'); if (sel) sel.value = type; }
    applyFilters();
  }, 100);
}

// ===== CONTACT FORM =====
function submitContact() {
  const name = document.getElementById('contact-name')?.value;
  const email = document.getElementById('contact-email')?.value;
  if (!name || !email) { showToast('Please fill all required fields', 'error'); return; }
  showToast('✅ Message sent! We\'ll get back to you soon.', 'success');
  ['contact-name','contact-email','contact-phone','contact-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

// ===== TOAST =====
function showToast(msg, type = 'default') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    const backTop = document.getElementById('back-to-top');
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 400);
  });
}

function toggleMobileNav() {
  const nav = document.getElementById('mobile-nav');
  const ham = document.getElementById('hamburger');
  const open = nav.classList.toggle('open');
  ham.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
function closeMobileNav() {
  const nav = document.getElementById('mobile-nav');
  const ham = document.getElementById('hamburger');
  nav.classList.remove('open');
  ham.classList.remove('open');
  document.body.style.overflow = '';
}

// ===== FADE IN OBSERVER =====
function initFadeIn() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => obs.observe(el));
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
    }, 20);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderTestimonials();
  initNavbar();
  initFadeIn();

  // Back to top
  document.getElementById('back-to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) closeModal(); });
  });

  // Keyboard ESC
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Search on enter
  document.getElementById('search-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleSearch(); });

  // Counter animation on scroll into view
  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { animateCounters(); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(statsSection);
  }

  navigateTo('home');
});
