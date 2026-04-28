// ===== DATA =====
const emojis = {
  Books: '📚', Electronics: '💻', Gadgets: '🎧',
  Appliances: '🍳', Furniture: '🛋️', Clothes: '👗',
  Sports: '⚽', Stationery: '✏️'
};

let listings = [
  { id: 1, title: 'Engineering Mathematics Vol 1 & 2', cat: 'Books', price: 350, origPrice: 890, condition: 'Good', college: 'GL Bajaj', seller: 'Rahul S.', phone: '9876543210', desc: 'Both volumes by R.K. Jain. Used for 1 semester. Good condition, no torn pages. Very helpful for exams.', urgent: false, liked: false, time: '2h ago', rating: '4.8' },
  { id: 2, title: 'HP Laptop 15s (Core i5 8th Gen)', cat: 'Electronics', price: 22000, origPrice: 42000, condition: 'Good', college: 'Sharda', seller: 'Priya M.', phone: '9812345678', desc: 'HP 15s, 8GB RAM, 512GB SSD. Battery replaced 3 months ago. Charger included. Perfect for coding and assignments.', urgent: true, liked: false, time: '5h ago', rating: '4.6' },
  { id: 3, title: 'Sony WH-1000XM4 Headphones', cat: 'Gadgets', price: 8500, origPrice: 29990, condition: 'Like New', college: 'Galgotias', seller: 'Arjun K.', phone: '9834512345', desc: 'Bought in Jan 2024, barely used. All accessories included. Noise cancellation works perfectly. Box available.', urgent: false, liked: true, time: '1d ago', rating: '4.9' },
  { id: 4, title: 'Induction Cooktop + Pressure Cooker', cat: 'Appliances', price: 1200, origPrice: 3200, condition: 'Good', college: 'GNIOT', seller: 'Sneha R.', phone: '9845678901', desc: 'Philips induction cooktop + 3L pressure cooker. Leaving hostel, must sell by Sunday. Both in good condition.', urgent: true, liked: false, time: '3h ago', rating: '4.7' },
  { id: 5, title: 'Data Structures & Algorithms (CLRS)', cat: 'Books', price: 450, origPrice: 1200, condition: 'Like New', college: 'NIET', seller: 'Vishal P.', phone: '9867890123', desc: 'CLRS original edition. Barely used. Perfect for placements and competitive coding interviews.', urgent: false, liked: false, time: '6h ago', rating: '4.5' },
  { id: 6, title: 'Study Table with Drawer', cat: 'Furniture', price: 2500, origPrice: 6000, condition: 'Good', college: 'Bennett University', seller: 'Aisha T.', phone: '9878901234', desc: 'Wooden study table, fits hostel room perfectly. Self-collection only from hostel. Minor scratch on side.', urgent: false, liked: false, time: '1d ago', rating: '4.3' },
  { id: 7, title: 'JBL Go 3 Bluetooth Speaker', cat: 'Gadgets', price: 1200, origPrice: 3299, condition: 'Like New', college: 'Amity', seller: 'Dev S.', phone: '9889012345', desc: 'JBL Go 3, waterproof. 5 hrs battery. Box and charging cable included. Excellent sound quality.', urgent: false, liked: false, time: '12h ago', rating: '4.8' },
  { id: 8, title: 'Physics by H.C. Verma (Part 1 & 2)', cat: 'Books', price: 280, origPrice: 750, condition: 'Fair', college: 'Galgotias', seller: 'Neha G.', phone: '9890123456', desc: 'Some highlights and notes. Very useful for competitive exams. Both parts available together.', urgent: true, liked: false, time: '30m ago', rating: '4.4' },
  { id: 9, title: 'Casio FX-991EX Scientific Calculator', cat: 'Stationery', price: 600, origPrice: 1295, condition: 'Like New', college: 'GL Bajaj', seller: 'Rohan B.', phone: '9801234567', desc: 'Works perfectly. All functions intact. Includes protective case. Essential for engineering students.', urgent: false, liked: false, time: '2d ago', rating: '4.9' },
  { id: 10, title: 'Room Cooler (Symphony 27L)', cat: 'Appliances', price: 3800, origPrice: 9000, condition: 'Good', college: 'GNIOT', seller: 'Sumit K.', phone: '9812340678', desc: '1 year old Symphony cooler. Summer is here! Great cooling. Minor cosmetic scratch. Works perfectly.', urgent: true, liked: false, time: '1h ago', rating: '4.6' },
  { id: 11, title: 'Nike Sports Kit (Bag + Shoes)', cat: 'Sports', price: 900, origPrice: 3500, condition: 'Good', college: 'Sharda', seller: 'Kiran J.', phone: '9823456789', desc: 'Size 9 shoes, Nike bag. Used 6 months. Selling because changing sport. Both items available.', urgent: false, liked: false, time: '3d ago', rating: '4.2' },
  { id: 12, title: 'Trimmer + Grooming Kit', cat: 'Gadgets', price: 500, origPrice: 1800, condition: 'Like New', college: 'IMS Noida', seller: 'Ankit M.', phone: '9834567890', desc: 'Philips trimmer with all attachments. Works like new. Leaving hostel, must sell. All accessories included.', urgent: true, liked: false, time: '4h ago', rating: '4.7' },
  { id: 13, title: 'DSLR Canon 1500D + 18-55mm Lens', cat: 'Electronics', price: 18000, origPrice: 35000, condition: 'Good', college: 'Bennett University', seller: 'Zara K.', phone: '9867123456', desc: 'Canon EOS 1500D with kit lens. ~3000 shots. Bag and SD card included. Great for photography students.', urgent: false, liked: false, time: '2d ago', rating: '4.8' },
  { id: 14, title: 'Organic Chemistry by Morrison & Boyd', cat: 'Books', price: 320, origPrice: 950, condition: 'Good', college: 'Amity', seller: 'Preethi S.', phone: '9845123456', desc: 'Morrison & Boyd classic. Good condition with minimal notes. Perfect for chemistry students.', urgent: false, liked: false, time: '8h ago', rating: '4.5' },
  { id: 15, title: 'Single Bed Mattress (5x2.5 ft)', cat: 'Furniture', price: 1800, origPrice: 5500, condition: 'Good', college: 'Galgotias', seller: 'Mohit R.', phone: '9812367890', desc: 'Foam mattress, perfect hostel size. Clean and hygienic. Selling as shifting to new room with bed.', urgent: true, liked: false, time: '45m ago', rating: '4.3' },
  { id: 16, title: 'Mi Band 7 Fitness Tracker', cat: 'Gadgets', price: 1500, origPrice: 3499, condition: 'Like New', college: 'NIET', seller: 'Tanvi A.', phone: '9878234567', desc: 'Mi Band 7, used 2 months. Strap replaced (new). All health tracking features work perfectly.', urgent: false, liked: false, time: '6h ago', rating: '4.6' },
];

let activeCategory = 'All';
let activeFilter = 'All';
let activeCollege = 'All';
let uploadCount = 0;

// ===== RENDER LISTINGS =====
function renderListings() {
  const search = document.getElementById('searchInput').value.toLowerCase().trim();
  const sort = document.getElementById('sortSelect').value;

  let filtered = listings.filter(l => {
    const matchCat = activeCategory === 'All' || l.cat === activeCategory;
    const matchCollege = activeCollege === 'All' || l.college === activeCollege;
    const matchSearch = !search || l.title.toLowerCase().includes(search) || l.cat.toLowerCase().includes(search) || l.college.toLowerCase().includes(search);
    const matchFilter =
      activeFilter === 'All' ||
      (activeFilter === 'Like New' && l.condition === 'Like New') ||
      (activeFilter === 'Good' && l.condition === 'Good') ||
      (activeFilter === 'Fair' && l.condition === 'Fair') ||
      (activeFilter === 'Urgent' && l.urgent) ||
      (activeFilter === 'Under 500' && l.price < 500) ||
      (activeFilter === 'Under 2000' && l.price < 2000);
    return matchCat && matchCollege && matchSearch && matchFilter;
  });

  if (sort === 'low') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'high') filtered.sort((a, b) => b.price - a.price);
  // Default: recent (as-is, newest first for new posts)

  const grid = document.getElementById('listingsGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('listingCount');
  countEl.textContent = filtered.length + ' item' + (filtered.length !== 1 ? 's' : '');

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = filtered.map(l => {
    const isNew = isNewItem(l);
    const condClass = l.condition === 'Like New' ? 'like-new' : l.condition.toLowerCase();
    const emoji = emojis[l.cat] || '📦';
    return `
      <div class="card" onclick="openDetail(${l.id})">
        <div class="card-img">${emoji}</div>
        ${l.urgent ? '<div class="card-badge urgent">Urgent</div>' : (isNew ? '<div class="card-badge new-item">New</div>' : '')}
        <div class="card-body">
          <div class="card-title" title="${l.title}">${l.title}</div>
          <div class="card-meta">📍 ${l.college} · ${l.time}</div>
          <span class="condition ${condClass}">${l.condition}</span>
          <div class="card-footer">
            <div>
              <span class="price">₹${l.price.toLocaleString('en-IN')}</span>
              ${l.origPrice ? `<span class="original-price">₹${l.origPrice.toLocaleString('en-IN')}</span>` : ''}
            </div>
            <button class="wish-btn ${l.liked ? 'liked' : ''}" onclick="toggleLike(event, ${l.id})" title="${l.liked ? 'Remove from wishlist' : 'Add to wishlist'}">
              ${l.liked ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function isNewItem(l) {
  return l.time.includes('m ago') || l.time === '1h ago' || l.time === '2h ago' || l.time === 'Just now';
}

// ===== FILTERS =====
function setCat(cat) {
  activeCategory = cat;
  document.querySelectorAll('.cat').forEach(c => {
    const name = c.querySelector('.cat-name').textContent;
    c.classList.toggle('active', name === cat);
  });
  document.getElementById('listingTitle').textContent = cat === 'All' ? 'All Listings' : cat;
  renderListings();
}

function setFilter(f) {
  activeFilter = f;
  document.querySelectorAll('.filter-chip').forEach(c => {
    c.classList.toggle('active', c.textContent.trim() === f);
  });
  renderListings();
}

function filterCollege(c) {
  activeCollege = c;
  document.querySelectorAll('.college-pill').forEach(p => {
    p.classList.toggle('active', p.textContent.trim() === c);
  });
  renderListings();
}

function filterListings() {
  renderListings();
}

// ===== WISHLIST =====
function toggleLike(e, id) {
  e.stopPropagation();
  const l = listings.find(x => x.id === id);
  if (l) {
    l.liked = !l.liked;
    renderListings();
    showToast(l.liked ? '❤️ Added to wishlist' : 'Removed from wishlist');
  }
}

// ===== DETAIL VIEW =====
function openDetail(id) {
  const l = listings.find(x => x.id === id);
  if (!l) return;

  const savings = l.origPrice ? Math.round((1 - l.price / l.origPrice) * 100) : 0;
  const condClass = l.condition === 'Like New' ? 'like-new' : l.condition.toLowerCase();
  const emoji = emojis[l.cat] || '📦';

  document.getElementById('detailContent').innerHTML = `
    <div style="position:relative">
      <div class="detail-img">${emoji}</div>
      <button class="detail-close-btn" onclick="closeDetail()">✕</button>
    </div>
    <div class="detail-content">
      <div class="detail-price">
        ₹${l.price.toLocaleString('en-IN')}
        ${l.origPrice ? `<span class="detail-orig">₹${l.origPrice.toLocaleString('en-IN')}</span>` : ''}
        ${savings > 0 ? `<span class="savings-badge">${savings}% off</span>` : ''}
      </div>
      <div class="detail-title">${l.title}</div>
      <div class="detail-tags">
        <span class="tag">📂 ${l.cat}</span>
        <span class="tag condition ${condClass}">${l.condition}</span>
        <span class="tag">📍 ${l.college}</span>
        ${l.urgent ? '<span class="tag urgent-tag">🔥 Urgent Sale</span>' : ''}
      </div>
      <p class="detail-desc">${l.desc}</p>
      <div class="seller-card">
        <div class="seller-avatar">${l.seller[0].toUpperCase()}</div>
        <div>
          <div class="seller-name">${l.seller}</div>
          <div class="rating">⭐ ${l.rating} Rating</div>
          <div class="seller-info">${l.college} · Posted ${l.time}</div>
        </div>
      </div>
      <div class="action-btns">
        <button class="btn-call" onclick="contactSeller('${l.phone}', '${l.title.replace(/'/g,"\\'")}')">📞 Call Seller</button>
        <button class="btn-whatsapp" onclick="whatsappSeller('${l.phone}', '${l.title.replace(/'/g,"\\'")}', ${l.price})">💬 WhatsApp</button>
      </div>
      <button class="btn-wishlist" onclick="detailToggleLike(${l.id})">
        ${l.liked ? '❤️ Remove from Wishlist' : '🤍 Save to Wishlist'}
      </button>
    </div>
  `;
  document.getElementById('detailModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDetail() {
  document.getElementById('detailModal').classList.remove('open');
  document.body.style.overflow = '';
}

function detailToggleLike(id) {
  const l = listings.find(x => x.id === id);
  if (l) {
    l.liked = !l.liked;
    showToast(l.liked ? '❤️ Added to wishlist' : 'Removed from wishlist');
    openDetail(id); // re-render detail
  }
}

function contactSeller(phone, title) {
  showToast(`📞 Seller contact: +91 ${phone}`);
}

function whatsappSeller(phone, title, price) {
  const msg = encodeURIComponent(`Hi! I saw your listing "${title}" for ₹${price} on CollegeBazaar (Greater Noida). Is it still available?`);
  window.open(`https://wa.me/91${phone}?text=${msg}`, '_blank');
}

// ===== SELL MODAL =====
function openSell() {
  document.getElementById('sellModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSell() {
  document.getElementById('sellModal').classList.remove('open');
  document.body.style.overflow = '';
}

function simulateUpload() {
  if (uploadCount >= 5) {
    showToast('⚠️ Maximum 5 photos allowed');
    return;
  }
  uploadCount++;
  const icons = ['📚', '💻', '🎧', '🍳', '🛋️', '👗', '⚽', '✏️', '📦', '📷'];
  const icon = icons[Math.floor(Math.random() * icons.length)];
  const prev = document.getElementById('imgPreview');
  const div = document.createElement('div');
  div.className = 'img-prev-item';
  div.textContent = icon;
  prev.appendChild(div);
  showToast(`📷 Photo ${uploadCount} added`);
}

function submitListing() {
  const title = document.getElementById('itemTitle').value.trim();
  const priceVal = document.getElementById('itemPrice').value;
  const price = parseInt(priceVal);
  const cat = document.getElementById('itemCategory').value;
  const cond = document.getElementById('itemCondition').value;
  const college = document.getElementById('itemCollege').value;
  const desc = document.getElementById('itemDesc').value.trim() || 'No description provided.';
  const phone = document.getElementById('itemPhone').value.trim() || '0000000000';
  const origPrice = parseInt(document.getElementById('itemOrigPrice').value) || 0;
  const urgent = document.getElementById('urgentCheck').checked;

  if (!title) { showToast('⚠️ Please enter item title'); return; }
  if (!price || price <= 0) { showToast('⚠️ Please enter a valid price'); return; }

  const newListing = {
    id: Date.now(),
    title, cat, price, origPrice, condition: cond,
    college, seller: 'You', phone, desc, urgent,
    liked: false, time: 'Just now', rating: 'New'
  };

  listings.unshift(newListing);
  closeSell();

  // Reset form
  document.getElementById('itemTitle').value = '';
  document.getElementById('itemPrice').value = '';
  document.getElementById('itemOrigPrice').value = '';
  document.getElementById('itemDesc').value = '';
  document.getElementById('itemPhone').value = '';
  document.getElementById('imgPreview').innerHTML = '';
  document.getElementById('urgentCheck').checked = false;
  uploadCount = 0;

  // Update stats
  document.getElementById('statsActive').textContent = listings.length;

  // Reset to All to show new listing
  activeCategory = 'All';
  activeFilter = 'All';
  document.querySelectorAll('.cat').forEach(c => c.classList.remove('active'));
  document.querySelector('.cat').classList.add('active');
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.filter-chip').classList.add('active');

  renderListings();
  showToast('✅ Listing posted successfully!');
}

// ===== TOAST =====
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ===== OTHER UI =====
function toggleLogin() {
  showToast('🔐 Login with your college email to continue');
}

function setPage(page, el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  if (page === 'chats') showToast('💬 Login to view your chats');
  if (page === 'explore') { setCat('All'); showToast('🔍 Explore all categories'); }
  if (page === 'profile') showToast('👤 Login to view your profile');
}

// ===== CLOSE MODALS ON OVERLAY CLICK =====
document.getElementById('detailModal').addEventListener('click', function(e) {
  if (e.target === this) closeDetail();
});
document.getElementById('sellModal').addEventListener('click', function(e) {
  if (e.target === this) closeSell();
});

// ===== KEYBOARD ESC =====
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeDetail();
    closeSell();
  }
});

// ===== INIT =====
renderListings();
