// Event Data Management
let eventsData = [];

// Load events from JSON file
async function loadEvents() {
    try {
        const response = await fetch('events.json');
        eventsData = await response.json();
        displayEvents();
        updateEventCount();
    } catch (error) {
        console.error('Error loading events:', error);
        // Use sample data if events.json doesn't exist
        loadSampleEvents();
    }
}

// Load sample events as fallback
function loadSampleEvents() {
    eventsData = [
        {
            id: 1,
            name: "Algorithmic Trading",
            description: "Design and implement algorithmic trading strategies using real-time market data. Test your coding and analytical skills in creating profitable trading bots.",
            date: "2025-11-20",
            time: "10:00 AM",
            venue: "Seminar Hall A, ECE Block",
            prizePool: "₹15,000",
            image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&h=300&fit=crop",
            teamSize: "1-2",
            registrationDeadline: "2025-11-18"
        },
        {
            id: 2,
            name: "Blinkathon",
            description: "A hardware hackathon focused on embedded systems and IoT. Build innovative solutions using Arduino, Raspberry Pi, and various sensors.",
            date: "2025-11-22",
            time: "09:00 AM",
            venue: "ECE Lab 2, Ground Floor",
            prizePool: "₹20,000",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=300&fit=crop",
            teamSize: "2-4",
            registrationDeadline: "2025-11-20"
        },
        {
            id: 3,
            name: "IQ Ideathon",
            description: "Present your innovative ideas to solve real-world problems. A platform to showcase your creativity and entrepreneurial thinking.",
            date: "2025-11-25",
            time: "02:00 PM",
            venue: "Auditorium, Main Block",
            prizePool: "₹12,000",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
            teamSize: "1-3",
            registrationDeadline: "2025-11-23"
        },
        {
            id: 4,
            name: "AI Eduthon",
            description: "Explore the world of Artificial Intelligence and Machine Learning. Build AI models to solve challenging problems in education technology.",
            date: "2025-11-27",
            time: "10:00 AM",
            venue: "Computer Lab 3, ECE Block",
            prizePool: "₹18,000",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
            teamSize: "1-3",
            registrationDeadline: "2025-11-25"
        },
        {
            id: 5,
            name: "Aeromodelling",
            description: "Design, build, and fly your own aeromodel. Compete in various categories including gliders, powered aircraft, and drones.",
            date: "2025-11-28",
            time: "08:00 AM",
            venue: "College Ground",
            prizePool: "₹15,000",
            image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&h=300&fit=crop",
            teamSize: "2-3",
            registrationDeadline: "2025-11-26"
        },
        {
            id: 6,
            name: "National Integration Challenge",
            description: "A multidisciplinary competition promoting national integration through technology. Solve challenges related to social, cultural, and technical domains.",
            date: "2025-11-30",
            time: "11:00 AM",
            venue: "Seminar Hall B, ECE Block",
            prizePool: "₹10,000",
            image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=500&h=300&fit=crop",
            teamSize: "3-4",
            registrationDeadline: "2025-11-28"
        }
    ];
    displayEvents();
    updateEventCount();
}

// Display events on the page
function displayEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    eventsGrid.innerHTML = '';

    eventsData.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });
}

// Create event card element
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';

    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    card.innerHTML = `
        <img src="${event.image}" alt="${event.name}" class="event-image" onerror="this.src='https://via.placeholder.com/500x300/0a0a0f/00ffff?text=${encodeURIComponent(event.name)}'">
        <div class="event-header">
            <h3 class="event-title">${event.name}</h3>
        </div>
        <div class="event-info">
            <div class="event-info-item">Date: ${formattedDate}</div>
            <div class="event-info-item">Time: ${event.time}</div>
            <div class="event-info-item">Venue: ${event.venue}</div>
            <div class="event-info-item">Team Size: ${event.teamSize} members</div>
        </div>
        <div class="prize-pool">
            <div class="prize-label">PRIZE POOL</div>
            <div class="prize-amount">${event.prizePool}</div>
        </div>
        <div class="event-buttons">
            <button class="btn btn-register" onclick="openRegistrationModal(${event.id})">REGISTER</button>
            <button class="btn btn-explore" onclick="openDetailsModal(${event.id})">EXPLORE</button>
        </div>
    `;

    return card;
}

// Update event count in hero section
function updateEventCount() {
    const eventCountElement = document.getElementById('eventCount');
    let count = 0;
    const targetCount = eventsData.length;

    const interval = setInterval(() => {
        count++;
        eventCountElement.textContent = count;
        if (count >= targetCount) {
            clearInterval(interval);
        }
    }, 100);
}

// Modal Management
const registrationModal = document.getElementById('registrationModal');
const detailsModal = document.getElementById('detailsModal');
const closeModalBtn = document.querySelector('.close-modal');
const closeDetailsBtn = document.querySelector('.close-details');

// Open registration modal
function openRegistrationModal(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;

    document.getElementById('eventId').value = event.id;
    document.getElementById('eventName').value = event.name;

    registrationModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Open details modal
function openDetailsModal(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;

    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const detailsContent = `
        <div class="event-detail-content">
            <h3>${event.name}</h3>
            <div class="event-detail-info">
                <div class="detail-item">
                    <span class="detail-label">Date:</span>
                    <span class="detail-value">${formattedDate}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Time:</span>
                    <span class="detail-value">${event.time}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Venue:</span>
                    <span class="detail-value">${event.venue}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Team Size:</span>
                    <span class="detail-value">${event.teamSize} members</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Prize Pool:</span>
                    <span class="detail-value">${event.prizePool}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Registration Deadline:</span>
                    <span class="detail-value">${new Date(event.registrationDeadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>
            <div class="event-description">
                <h4 style="color: var(--primary-color); font-family: 'Orbitron', sans-serif; margin-bottom: 1rem;">About the Event</h4>
                <p>${event.description}</p>
            </div>
            <div style="margin-top: 2rem; text-align: center;">
                <button class="btn btn-register" onclick="closeDetailsModalAndRegister(${event.id})">REGISTER NOW</button>
            </div>
        </div>
    `;

    document.getElementById('eventDetails').innerHTML = detailsContent;
    detailsModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close details and open registration
function closeDetailsModalAndRegister(eventId) {
    detailsModal.style.display = 'none';
    openRegistrationModal(eventId);
}

// Close modals
closeModalBtn.onclick = function() {
    registrationModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('registrationForm').reset();
}

closeDetailsBtn.onclick = function() {
    detailsModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
    if (event.target == registrationModal) {
        registrationModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('registrationForm').reset();
    }
    if (event.target == detailsModal) {
        detailsModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Team size selection handler
document.getElementById('teamSize').addEventListener('change', function() {
    const teamMembersGroup = document.getElementById('teamMembersGroup');
    if (this.value > 1) {
        teamMembersGroup.style.display = 'block';
        document.getElementById('teamMembers').required = true;
    } else {
        teamMembersGroup.style.display = 'none';
        document.getElementById('teamMembers').required = false;
    }
});

// Form submission handler
document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const formData = {
        eventId: document.getElementById('eventId').value,
        eventName: document.getElementById('eventName').value,
        studentName: document.getElementById('studentName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        rollNumber: document.getElementById('rollNumber').value,
        year: document.getElementById('year').value,
        department: document.getElementById('department').value,
        teamSize: document.getElementById('teamSize').value,
        teamMembers: document.getElementById('teamMembers').value,
        registrationDate: new Date().toISOString()
    };

    // Save registration data
    saveRegistration(formData);

    // Show success message
    showSuccessMessage();

    // Close modal and reset form
    registrationModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    this.reset();
});

// Save registration to localStorage (in production, this would be sent to a server)
function saveRegistration(data) {
    let registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
    registrations.push(data);
    localStorage.setItem('registrations', JSON.stringify(registrations));

    // Also save to a downloadable format
    saveRegistrationToFile(data);
}

// Save registration to file
function saveRegistrationToFile(data) {
    // In a real application, this would send data to a server
    // For now, we'll prepare it for download
    const registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
    const blob = new Blob([JSON.stringify(registrations, null, 2)], { type: 'application/json' });

    // Store the latest registration data
    console.log('Registration saved:', data);
}

// Show success message
function showSuccessMessage() {
    const successMsg = document.getElementById('successMessage');
    successMsg.classList.add('show');

    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 3000);
}

// Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const bars = document.querySelectorAll('.bar');
    bars[0].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(-5px, 6px)' : 'none';
    bars[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    bars[2].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(-5px, -6px)' : 'none';
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');

        // Reset hamburger
        const bars = document.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';

        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Smooth scroll with offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// Download registrations function (admin use)
function downloadRegistrations() {
    const registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
    const dataStr = JSON.stringify(registrations, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'event-registrations.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Make download function available globally for admin access
window.downloadRegistrations = downloadRegistrations;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadEvents();

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe event cards
    setTimeout(() => {
        document.querySelectorAll('.event-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
    }, 500);
});

// Console message for admin
console.log('%cECE Department Tech Fest', 'color: #00ffff; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #00ffff;');
console.log('%cTo download all registrations, type: downloadRegistrations()', 'color: #ff00ff; font-size: 14px;');
