// =====================================================
// PORTFOLIO SCRIPT - Production Ready
// =====================================================

// =====================================================
// DARK MODE TOGGLE
// =====================================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Initialize theme on page load
initializeTheme();

// =====================================================
// MOBILE NAVIGATION
// =====================================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// =====================================================
// SMOOTH SCROLLING & ACTIVE NAV LINK
// =====================================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

// =====================================================
// TYPING ANIMATION
// =====================================================

const typingText = document.getElementById('typingText');
const roles = [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'Problem Solver',
    'Web Enthusiast'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;
let deleteSpeed = 50;
let delayBetweenRoles = 2000;

function typeAnimation() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = deleteSpeed;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = delayBetweenRoles;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeAnimation, typeSpeed);
}

// Start typing animation
if (typingText) {
    typeAnimation();
}

// =====================================================
// SCROLL PROGRESS BAR
// =====================================================

const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// =====================================================
// SCROLL REVEAL ANIMATIONS (Intersection Observer)
// =====================================================

const revealElements = document.querySelectorAll('.about-content, .skill-category, .project-card, .stat, .about-text');

const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // revealOnScroll.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(element => {
    element.classList.add('reveal');
    revealOnScroll.observe(element);
});

// =====================================================
// BACK TO TOP BUTTON
// =====================================================

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =====================================================
// PROJECTS DATA
// =====================================================

const projects = [
    {
        id: 1,
        title: 'Calculator',
        description: 'A fully functional calculator with basic arithmetic operations, clean UI, and responsive design.',
        image: '🧮',
        tags: ['HTML5', 'CSS3', 'JavaScript'],
        category: 'frontend',
        liveLink: 'https://new-calculator-web.netlify.app/',
        githubLink: 'https://github.com/Sachin-008/calculator'
    },
    {
        id: 2,
        title: 'Tic Tac Toe',
        description: 'Interactive Tic Tac Toe game with player vs computer mode, score tracking, and smooth animations.',
        image: '⭕',
        tags: ['JavaScript', 'CSS3', 'Game Logic'],
        category: 'frontend',
        liveLink: 'https://tic-tac-toe-sachin.netlify.app/',
        githubLink: 'https://github.com/Sachin-008/tictactoe'
    },
    {
        id: 3,
        title: 'Stone Paper Scissor',
        description: 'Classic Stone Paper Scissor game with AI opponent, score counter, and animated results display.',
        image: '✂️',
        tags: ['JavaScript', 'CSS3', 'Animations'],
        category: 'frontend',
        liveLink: 'https://game-stonepaper.netlify.app/',
        githubLink: 'https://github.com/Sachin-008/stonepaperscissor'
    }
];

// =====================================================
// RENDER PROJECTS
// =====================================================

const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
    projectsGrid.innerHTML = '';
    
    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(project => project.category === filter);
    
    filteredProjects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card reveal';
        projectCard.style.animationDelay = `${index * 0.1}s`;
        
        projectCard.innerHTML = `
            <div class="project-header">${project.image}</div>
            <div class="project-body">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank" rel="noopener noreferrer" class="project-link">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                        Live Demo
                    </a>
                    <a href="${project.githubLink}" target="_blank" rel="noopener noreferrer" class="project-link secondary">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        Code
                    </a>
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
        
        // Add scroll reveal to newly added cards
        projectCard.classList.add('reveal');
        revealOnScroll.observe(projectCard);
    });
}

// Filter projects
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        renderProjects(filter);
    });
});

// Initial render
renderProjects();

// =====================================================
// CONTACT FORM VALIDATION & SUBMISSION
// =====================================================

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formStatus = document.getElementById('formStatus');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm() {
    let isValid = true;
    
    // Reset error states
    [nameInput, emailInput, messageInput].forEach(input => {
        input.parentElement.classList.remove('error');
    });
    
    // Validate name
    if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!emailRegex.test(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate message
    if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
    const errorSpan = formGroup.querySelector('.error-message');
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

function clearForm() {
    contactForm.reset();
    [nameInput, emailInput, messageInput].forEach(input => {
        input.parentElement.classList.remove('error');
    });
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.className = '';
    
    if (validateForm()) {
        // Simulate form submission
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
        
        console.log('Form submitted:', {
            name: nameInput.value,
            email: emailInput.value,
            message: messageInput.value
        });
        
        // Clear form after 2 seconds
        setTimeout(() => {
            clearForm();
            formStatus.className = '';
        }, 2000);
        
        // Optional: Send to backend
        // sendFormToBackend({...});
    } else {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✗ Please fix the errors above';
    }
});

// Optional: Clear error on input
[nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
        input.parentElement.classList.remove('error');
    });
});

// =====================================================
// OPTIONAL: SEND FORM TO BACKEND
// =====================================================

async function sendFormToBackend(formData) {
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            console.log('Form sent to backend');
        } else {
            console.error('Failed to send form');
        }
    } catch (error) {
        console.error('Error sending form:', error);
    }
}

// =====================================================
// KEYBOARD SHORTCUTS
// ===================================================== 

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search (can be expanded for search functionality)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Future: Implement search or command palette
    }
    
    // Escape to close mobile menu
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// =====================================================
// PAGE LOAD ANIMATIONS
// ===================================================== 

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// =====================================================
// PERFORMANCE: LAZY LOADING (Optional)
// ===================================================== 

if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// =====================================================
// ERROR HANDLING
// ===================================================== 

window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// =====================================================
// INITIALIZATION COMPLETE
// ===================================================== 

console.log('Portfolio script loaded successfully');
