// Menu data
const menuData = {
  starters: [
    { name: 'Paneer Tikka', desc: 'Cottage cheese cubes marinated in spices, grilled to perfection.', price: '₹249', tag: 'veg' },
    { name: 'Chicken Seekh Kebab', desc: 'Minced chicken skewers with aromatic herbs and spices.', price: '₹299', tag: 'nonveg' },
    { name: 'Veg Spring Rolls', desc: 'Crispy rolls stuffed with fresh vegetables and served with dip.', price: '₹199', tag: 'veg' },
    { name: 'Tandoori Mushroom', desc: 'Button mushrooms marinated in tandoori masala and char-grilled.', price: '₹229', tag: 'veg' },
    { name: 'Fish Amritsari', desc: 'Batter-fried fish fillets with ajwain and gram flour crust.', price: '₹349', tag: 'nonveg' },
    { name: 'Hara Bhara Kebab', desc: 'Spinach and green pea patties, shallow fried until golden.', price: '₹219', tag: 'veg' },
  ],
  main: [
    { name: 'Butter Chicken', desc: 'Tender chicken in a rich, creamy tomato gravy — our bestseller.', price: '₹349', tag: 'nonveg' },
    { name: 'Dal Makhani', desc: 'Slow-cooked black lentils in butter and cream.', price: '₹249', tag: 'veg' },
    { name: 'Paneer Butter Masala', desc: 'Soft paneer cubes in a luscious tomato-cashew gravy.', price: '₹299', tag: 'veg' },
    { name: 'Mutton Rogan Josh', desc: 'Kashmiri-style mutton curry with aromatic whole spices.', price: '₹399', tag: 'nonveg' },
    { name: 'Veg Biryani', desc: 'Fragrant basmati rice layered with spiced vegetables.', price: '₹279', tag: 'veg' },
    { name: 'Chicken Biryani', desc: 'Hyderabadi-style dum biryani with tender chicken pieces.', price: '₹329', tag: 'nonveg' },
  ],
  oriental: [
    { name: 'Non Veg Oriental Platter', desc: 'Chef\'s special assortment of grilled Oriental delicacies.', price: '₹449', tag: 'nonveg' },
    { name: 'Chicken Manchurian', desc: 'Crispy chicken in tangy Indo-Chinese sauce.', price: '₹299', tag: 'nonveg' },
    { name: 'Veg Hakka Noodles', desc: 'Stir-fried noodles with fresh vegetables and soy sauce.', price: '₹219', tag: 'veg' },
    { name: 'Schezwan Fried Rice', desc: 'Spicy fried rice with Schezwan peppers and vegetables.', price: '₹239', tag: 'veg' },
    { name: 'Chilli Chicken Dry', desc: 'Crispy chicken tossed with bell peppers in spicy sauce.', price: '₹289', tag: 'nonveg' },
    { name: 'Veg Manchurian Gravy', desc: 'Vegetable balls in a savory Indo-Chinese gravy.', price: '₹229', tag: 'veg' },
  ],
  beverages: [
    { name: 'Fresh Lime Soda', desc: 'Refreshing sweet or salted lime soda.', price: '₹79', tag: 'veg' },
    { name: 'Masala Chai', desc: 'Traditional spiced tea brewed fresh.', price: '₹49', tag: 'veg' },
    { name: 'Mango Lassi', desc: 'Thick yogurt drink blended with ripe Alphonso mango.', price: '₹99', tag: 'veg' },
    { name: 'Cold Coffee', desc: 'Blended coffee with ice cream and chocolate drizzle.', price: '₹129', tag: 'veg' },
    { name: 'Fresh Fruit Juice', desc: 'Seasonal fruit juice — orange, watermelon, or mixed.', price: '₹109', tag: 'veg' },
    { name: 'Mineral Water', desc: '500ml packaged drinking water.', price: '₹30', tag: 'veg' },
  ],
};

// Render menu items
function renderMenu(category) {
  const grid = document.getElementById('menuGrid');
  const items = menuData[category] || [];

  grid.innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="menu-item-header">
        <h4>${item.name}</h4>
        <span class="price">${item.price}</span>
      </div>
      <p>${item.desc}</p>
      <span class="tag tag-${item.tag}">${item.tag === 'veg' ? 'Veg' : 'Non-Veg'}</span>
    </div>
  `).join('');
}

// Menu tabs
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.category);
  });
});

// Initial menu render
renderMenu('starters');

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Reservation form
const reserveForm = document.getElementById('reserveForm');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

reserveForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  showToast(`Thank you, ${name}! We'll call you shortly to confirm your reservation.`);
  reserveForm.reset();
});

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Smooth scroll offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.about-grid, .menu-highlight, .review-card, .contact-grid').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
