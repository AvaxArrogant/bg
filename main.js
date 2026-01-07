import './style.css'

const videos = [
  { title: "2020 Theme: Expecto Patronum", type: 'youtube', id: 'e1f8YgwDTYg', start: 280 },
  { title: "2019 Theme: This is Halloween", type: 'youtube', id: '1agTYBt-2SY' },
  { title: "2018 Theme: Master-Pieces", type: 'youtube', id: 'GMnhKAqpSWo' },
  { title: "Making of MasterPieces 2018", type: 'youtube', id: 'ygmgR1GQIFc' },
  { title: "2017 Theme: RIO - Festival of Animals", type: 'vimeo', id: '215517077' },
  { title: "Making of RIO - 2017", type: 'vimeo', id: '215508378' },
  { title: "Downtowners Tribute to Jim Julia", type: 'youtube', id: 'btO-QCXVws0' },
  { title: "2016 Theme: Wonderlandaway", type: 'youtube', id: 'F5v18HonadI' },
  { title: "2015 Theme: Merlin's Mystical Realm", type: 'youtube', id: 'OnKDbpnI2-8' },
  { title: "2014 Theme: A Mad Hatter's World", type: 'youtube', id: 'Czq9j2xVsoc' },
  { title: "2013 Theme: Gods of the Sun", type: 'youtube', id: 'JNKXFHHNX6A' },
  { title: "2012 Theme: The 4 Elements", type: 'youtube', id: 'LBp0VUA5Sf4' },
  { title: "2011 Theme: Midnight in New Orleans", type: 'youtube', id: 'uDAyectO9qo' },
  { title: "2010 Theme: The Curse of King Tut", type: 'youtube', id: 'yHvGIZr4Kt0' },
  { title: "2009 Theme: Venetian Fairytales", type: 'youtube', id: '7BWCznoGReo' },
  { title: "2008 Theme: El Dia de los Muertos", type: 'youtube', id: 'wG94qtCERBw' },
  { title: "2007 Theme: Toy Story", type: 'youtube', id: 'y6FjyXtzWpQ' }
];

const historyData = [
  { year: 2026, theme: "The Downtowners (TBD)", captain: "Anthony Stagliano Jr.", prize: "1st", captainPrize: "1st" },
  { year: 2020, theme: "Expecto Patronum", captain: "Anthony Stagliano Jr.", prize: "5th", captainPrize: "2nd" },
  { year: 2019, theme: "This is Halloween", captain: "Anthony Stagliano Jr.", prize: "2nd", captainPrize: "4th" },
  { year: 2018, theme: "Master-Pieces", captain: "Anthony Stagliano Jr.", prize: "5th", captainPrize: "-" },
  { year: 2017, theme: "RIO: Festival of Animals", captain: "Anthony Stagliano Jr.", prize: "6th", captainPrize: "-" },
  { year: 2016, theme: "The Land of All Seasons", captain: "Anthony Stagliano Jr.", prize: "6th", captainPrize: "-" },
  { year: 2015, theme: "Merlin's Mystical Realm", captain: "Frank DeVito", prize: "9th", captainPrize: "-" },
  { year: 2014, theme: "A Mad Hatter's World", captain: "Frank DeVito", prize: "3rd", captainPrize: "3rd" },
  { year: 2013, theme: "Gods of the Sun", captain: "Frank DeVito", prize: "2nd", captainPrize: "3rd" },
  { year: 2012, theme: "Pirates: Dead or Alive...", captain: "Frank DeVito", prize: "5th", captainPrize: "5th" },
  { year: 2011, theme: "Arctic Revolution", captain: "Frank DeVito", prize: "5th", captainPrize: "5th" },
  { year: 2010, theme: "Alien Nation", captain: "Jim Julia Sr.", prize: "7th", captainPrize: "-" },
  { year: 2009, theme: "Spirit of the Eagle", captain: "Jim Julia Sr.", prize: "4th", captainPrize: "5th" },
  { year: 2008, theme: "Samurai, Culture and Legend", captain: "Jim Julia Sr.", prize: "5th", captainPrize: "5th" },
  { year: 2007, theme: "The Search for Atlantis", captain: "Jim Julia Sr.", prize: "3rd", captainPrize: "2nd" },
  { year: 2006, theme: "Witches and Warlocks", captain: "Jim Julia Sr.", prize: "3rd", captainPrize: "3rd" },
  { year: 2005, theme: "The Lost World", captain: "Jim Julia Sr.", prize: "6th", captainPrize: "3rd" },
  { year: 2004, theme: "Russia: Empire of Peter the Great", captain: "Jim Julia Sr.", prize: "4th", captainPrize: "3rd" },
  { year: 2003, theme: "The Lost Civilization of Egypt", captain: "Jim Julia Sr.", prize: "4th", captainPrize: "3rd" },
  { year: 2002, theme: "Return of the Dragon", captain: "Jim Julia Sr.", prize: "1st", captainPrize: "1st" },
  { year: 2001, theme: "Global Celebration", captain: "Jim Julia Sr.", prize: "10th", captainPrize: "-" },
  { year: 2000, theme: "Journey to the Center of the Earth", captain: "Jim Julia Sr.", prize: "5th", captainPrize: "3rd" },
  { year: 1999, theme: "The Lion King", captain: "Jim Julia Sr.", prize: "7th", captainPrize: "-" },
  { year: 1998, theme: "Open Sesame!", captain: "Jim Julia Sr.", prize: "4th", captainPrize: "4th" },
  { year: 1997, theme: "Pirates", captain: "Jim Julia Sr.", prize: "2nd", captainPrize: "2nd" },
  { year: 1996, theme: "Knight Fever", captain: "Jim Julia Sr.", prize: "4th", captainPrize: "4th" },
  { year: 1981, theme: "Gargoyles", captain: "Bob Galvin", prize: "1st", captainPrize: "1st" },
  { year: 1979, theme: "Close Encounters of the Fantasy Kind", captain: "Bill Isaacs Sr.", prize: "1st", captainPrize: "1st" },
  { year: 1968, theme: "Tomahawk to Peacepipe", captain: "Bill Isaacs Sr.", prize: "1st", captainPrize: "-" },
  { year: 1967, theme: "Trooping the Colours", captain: "Bill Isaacs Sr.", prize: "1st", captainPrize: "1st" },
  { year: 1965, theme: "Ghengis Khan and the Monguls", captain: "Bill Isaacs Sr.", prize: "1st", captainPrize: "1st" },
  { year: 1964, theme: "Coronation", captain: "Bill Isaacs Sr.", prize: "1st", captainPrize: "3rd" }
];

document.querySelector('#app').innerHTML = `
  <nav class="navbar">
    <a href="#" class="nav-brand">DOWNTOWNERS</a>
    <button class="mobile-menu-btn" aria-label="Toggle navigation">
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>
    <ul class="nav-links">
      <li><a href="#about" class="nav-link">About</a></li>
      <li><a href="#events" class="nav-link">Events</a></li>
      <li><a href="#history" class="nav-link">History</a></li>
      <li><a href="#archive" class="nav-link">Archive</a></li>
      <li><a href="#contact" class="nav-link">Contact</a></li>
    </ul>
  </nav>

  <header class="hero">
    <div class="hero-content">
      <h1 class="">DOWNTOWNERS</h1>
      <h2 class="">Fancy Brigade</h2>
      <p class="animate-text">Champions of the Mummers Parade</p>
    </div>
  </header>

  <section id="about">
    <div class="about-container">
        <div class="about-text">
            <h2 class="section-title" style="text-align: left; margin-bottom: 2rem;">Who We Are</h2>
            <p>The Downtowners Fancy Brigade is a Philadelphia-based Mummers club within the Fancy Brigade Division. Established in 1959, we are a longstanding pillar of the annual Mummers Parade.</p>
            <p>Known for our innovation, pageantry, and competitive spirit, we have claimed multiple championship titles throughout our history, most recently being crowned the <strong>2026 Fancy Brigade Champions</strong>.</p>
            
            <div class="about-stats">
                <div class="stat-item">
                    <h3>1959</h3>
                    <p>Established</p>
                </div>
                <div class="stat-item">
                    <h3>#1</h3>
                    <p>2026 Champions</p>
                </div>
            </div>

            <a href="#contact" class="btn">Book The Brigade</a>
        </div>
        <div class="about-visual">
            <div class="about-img-wrapper">
                <img src="/mummers-about.png" alt="Downtowners Fancy Brigade Performance" class="about-img">
            </div>
            <!-- Decorative element -->
            <div style="position: absolute; top: -10px; bottom: -10px; right: -10px; width: 100%; border: 1px solid var(--accent-gold); border-radius: 20px; z-index: -1;"></div>
        </div>
    </div>
  </section>

  <section id="events" style="background: var(--bg-secondary);">
    <h2 class="section-title">Upcoming Events</h2>
    <div class="events-grid">
        <article class="event-card">
            <div class="event-date">May 15, 2026</div>
            <h3 class="event-title">Spring Serenade</h3>
            <p class="event-desc">Join us for an evening of music and celebration as we kick off our spring fundraising season. Live band, food, and drinks included.</p>
            <a href="#contact" style="color: var(--accent-purple); font-weight: 600; text-decoration: none;">GET TICKETS →</a>
        </article>
        <article class="event-card">
            <div class="event-date">August 22, 2026</div>
            <h3 class="event-title">Annual Beef & Beer</h3>
            <p class="event-desc">The legendary Downtowners Beef & Beer is back! Support the brigade and enjoy Philadelphia's finest roast beef.</p>
            <a href="#contact" style="color: var(--accent-purple); font-weight: 600; text-decoration: none;">LEARN MORE →</a>
        </article>
        <article class="event-card">
            <div class="event-date">November 1, 2026</div>
            <h3 class="event-title">2027 Theme Reveal</h3>
            <p class="event-desc">Be the first to know what the Downtowners will be performing for the 2027 Mummers Parade. Members only event.</p>
            <a href="#contact" style="color: var(--accent-purple); font-weight: 600; text-decoration: none;">MEMBERS AREA →</a>
        </article>
    </div>
  </section>

  <section id="history" class="timeline-section">
    <h2 class="section-title">Club History & Themes</h2>
    <div class="timeline-container" id="timeline">
        <!-- History injected here -->
    </div>
  </section>

  <section id="archive">
    <h2 class="section-title">Performance Archive</h2>
    <div class="gallery" id="gallery-grid">
        <!-- Videos injected here -->
    </div>
  </section>
  
  <section id="contact" style="background: linear-gradient(to top, #000, var(--bg-secondary)); padding-top: 4rem;">
    <h2 class="section-title">Get In Touch</h2>
    <div class="contact-container">
        <!-- Contact Info -->
        <div class="contact-info">
            <h3 style="font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--text-primary); margin-bottom: 1rem;">Let's Connect</h3>
            <p style="color: var(--text-secondary); margin-bottom: 2rem; font-size: 1.1rem;">Whether you want to book the brigade for an event, join our ranks, or just say hello, we'd love to hear from you.</p>
            
            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--accent-gold); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 1px;">Booking Inquiries</h4>
                <p><a href="mailto:booking@downtowners.com" style="color: var(--text-primary); text-decoration: none;">booking@downtowners.com</a></p>
            </div>

            <div class="social-links">
                <a href="#" class="social-icon" aria-label="Facebook">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" class="social-icon" aria-label="Instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#" class="social-icon" aria-label="Twitter">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
                <a href="#" class="social-icon" aria-label="YouTube">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
            </div>
        </div>

        <!-- Contact Form -->
        <form class="contact-form" onsubmit="event.preventDefault(); alert('Message sent! (Demo only)');">
            <div class="form-group">
                <input type="text" class="form-input" placeholder="Your Name" required>
            </div>
            <div class="form-group">
                <input type="email" class="form-input" placeholder="Your Email" required>
            </div>
            <div class="form-group">
                <textarea class="form-input" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" class="btn" style="width: 100%; margin-top: 0;">Send Message</button>
        </form>
    </div>
  </section>

  <footer>
    <p>&copy; ${new Date().getFullYear()} Downtowners Fancy Brigade. Organized for the Future.</p>
  </footer>
`

const galleryGrid = document.getElementById('gallery-grid');

videos.forEach((video, index) => {
  const card = document.createElement('article');
  card.className = 'video-card';
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';

  // Intersection Observer will handle animation on scroll

  let src = '';
  if (video.type === 'youtube') {
    src = `https://www.youtube.com/embed/${video.id}?enablejsapi=1&rel=0&origin=${window.location.origin}`;
    if (video.start) src += `&start=${video.start}`;
  } else if (video.type === 'vimeo') {
    src = `https://player.vimeo.com/video/${video.id}?badge=0&autopause=0&player_id=0&app_id=58479`;
  }

  card.innerHTML = `
    <div class="video-wrapper">
      <iframe 
        src="${src}" 
        width="100%" 
        height="100%" 
        frameborder="0" 
        allow="autoplay; fullscreen; picture-in-picture" 
        allowfullscreen 
        title="${video.title}"
        loading="lazy">
      </iframe>
    </div>
    <div class="card-content">
      <div style="display: flex; justify-content: space-between; align-items: start; gap: 1rem;">
        <h3 style="color: #fff; font-size: 1rem; margin: 0; font-family: 'Outfit', sans-serif; font-weight: 500; line-height: 1.4;">${video.title}</h3>
        <a href="${video.type === 'youtube' ? 'https://www.youtube.com/watch?v=' + video.id : 'https://vimeo.com/' + video.id}" 
           target="_blank" 
           style="color: var(--accent-gold); text-decoration: none; font-size: 0.8rem; font-weight: 600; white-space: nowrap; padding-top: 0.2rem;">
           WATCH ↗
        </a>
      </div>
    </div>
  `;

  galleryGrid.appendChild(card);
});

// Render History Timeline
const timelineContainer = document.getElementById('timeline');
historyData.forEach((item, index) => {
  const isFirstPlace = item.prize.includes('1st');
  const timelineItem = document.createElement('div');
  timelineItem.className = `timeline-item stagger-${(index % 3) + 1}`;

  timelineItem.innerHTML = `
        <div class="year-marker ${isFirstPlace ? 'gold-win' : ''}">${item.year}</div>
        <div class="history-card ${isFirstPlace ? 'gold-win' : ''}">
            <h3>${item.theme}</h3>
            <div class="history-details">
                <span>Captain: ${item.captain}</span>
                <span class="place-badge ${isFirstPlace ? 'first-place' : ''}">${item.prize} Prize</span>
                ${item.captainPrize !== '-' ? `<span>Capt Prize: ${item.captainPrize}</span>` : ''}
            </div>
        </div>
    `;

  timelineContainer.appendChild(timelineItem);
});

// Intersection Observer for fade-up animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible'); // For timeline items
      if (entry.target.style.animation === '') {
        entry.target.style.animation = `fadeUp 0.6s ease-out forwards`;
      }
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.video-card').forEach((card, index) => {
  // Add staggering delay based on index modulo column count approximation
  card.style.animationDelay = `${(index % 3) * 0.1}s`;
  observer.observe(card);
});

document.querySelectorAll('.timeline-item').forEach((item) => {
  observer.observe(item);
});


// Parallax Effect for Hero
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
    heroContent.style.opacity = 1 - scrolled / 500;
  }

  // Navbar background opacity
  const navbar = document.querySelector('.navbar');
  if (scrolled > 50) {
    navbar.style.background = 'rgba(5, 5, 5, 0.95)';
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
  } else {
    navbar.style.background = 'rgba(5, 5, 5, 0.8)';
    navbar.style.boxShadow = 'none';
  }
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-link');

mobileBtn.addEventListener('click', () => {
  mobileBtn.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(link => {
  link.addEventListener('click', () => {
    mobileBtn.classList.remove('active');
    navLinks.classList.remove('active');
  });
});
