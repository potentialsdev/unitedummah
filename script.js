document.addEventListener('DOMContentLoaded', function() {
    // Enhanced mobile detection for iPhone and Android
    const isMobile = /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                    window.innerWidth <= 768 || 
                    ('ontouchstart' in window);
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isAndroid = /Android/.test(navigator.userAgent);
    
    // Fix viewport height for mobile browsers (especially iOS Safari)
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    window.addEventListener('orientationchange', () => {
        setTimeout(setViewportHeight, 100);
    });
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (hamburger.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
            
            // Animate hamburger lines
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = '#000000';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = '#000000';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add staggered animation for service cards
                if (entry.target.classList.contains('service-card')) {
                    const serviceCards = document.querySelectorAll('.service-card');
                    serviceCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationDelay = `${index * 0.1}s`;
                            card.classList.add('animate-fade-up');
                        }, index * 100);
                    });
                }
                
                // Add staggered animation for about cards
                if (entry.target.classList.contains('about-card')) {
                    const aboutCards = document.querySelectorAll('.about-card');
                    aboutCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationDelay = `${index * 0.2}s`;
                            card.classList.add('animate-scale');
                        }, index * 150);
                    });
                }
                
                // Add staggered animation for event cards
                if (entry.target.classList.contains('event-card')) {
                    const eventCards = document.querySelectorAll('.event-card');
                    eventCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationDelay = `${index * 0.15}s`;
                            card.classList.add('animate-fade-left');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll(
        '.about-card, .service-card, .event-card, .contact-card, .hero-stats .stat-item'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    const mosqueIllustration = document.querySelector('.mosque-illustration');
    
    if (heroSection && mosqueIllustration) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.3;
            
            if (scrolled < heroSection.offsetHeight) {
                mosqueIllustration.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            }
        });
    }

    // Floating animation for hero elements
    const floatingElements = document.querySelectorAll('.float-item');
    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.5}s`;
    });

    // Counter animation for stats
    const animateCounter = (element, target) => {
        const duration = 2000;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(progress * target);
            element.textContent = current.toLocaleString() + (element.textContent.includes('+') ? '+' : '');
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    };

    // Observe stats for counter animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !statNumber.classList.contains('animated')) {
                    statNumber.classList.add('animated');
                    const text = statNumber.textContent;
                    let target = parseInt(text.replace(/[^\d]/g, ''));
                    
                    if (text.includes('K')) target *= 1000;
                    if (text.includes('M')) target *= 1000000;
                    
                    animateCounter(statNumber, target);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });

    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add hover effects to about cards
    const aboutCards = document.querySelectorAll('.about-card');
    
    aboutCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'all 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Button ripple effect
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .donate-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.position = 'absolute';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Form validation and submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message'];
            let isValid = true;
            
            requiredFields.forEach(field => {
                const input = this.querySelector(`[name="${field}"]`);
                if (!data[field]) {
                    input.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    input.style.borderColor = '#e2e8f0';
                }
            });
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const emailInput = this.querySelector('[name="email"]');
            if (data.email && !emailRegex.test(data.email)) {
                emailInput.style.borderColor = '#ef4444';
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
                submitBtn.style.background = '#10b981';
                
                // Reset form
                this.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                }, 3000);
            }
        });
    }

    // Prayer times and countdown functionality
    const prayerTimes = {
        fajr: { time: '05:30', display: '5:30 AM' },
        dhuhr: { time: '12:30', display: '12:30 PM' },
        asr: { time: '16:00', display: '4:00 PM' },
        maghrib: { time: '18:45', display: '6:45 PM' },
        isha: { time: '20:15', display: '8:15 PM' }
    };
    
    const updatePrayerTimes = () => {
        Object.entries(prayerTimes).forEach(([prayer, data]) => {
            const element = document.querySelector(`[data-prayer="${prayer}"]`);
            if (element) {
                element.textContent = data.display;
            }
        });
    };
    
    const getNextPrayer = () => {
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();
        
        const prayerOrder = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
        
        for (let prayer of prayerOrder) {
            const [hours, minutes] = prayerTimes[prayer].time.split(':').map(Number);
            const prayerTimeInMinutes = hours * 60 + minutes;
            
            if (currentTime < prayerTimeInMinutes) {
                return {
                    name: prayer.toUpperCase(),
                    timeInMinutes: prayerTimeInMinutes,
                    display: prayerTimes[prayer].display
                };
            }
        }
        
        // If no prayer today, return Fajr of next day
        const [hours, minutes] = prayerTimes.fajr.time.split(':').map(Number);
        return {
            name: 'FAJR',
            timeInMinutes: (hours * 60 + minutes) + (24 * 60), // Add 24 hours
            display: prayerTimes.fajr.display
        };
    };
    
    const updateCountdown = () => {
        const nextPrayer = getNextPrayer();
        const now = new Date();
        const currentTimeInMinutes = now.getHours() * 60 + now.getMinutes();
        
        let timeUntilPrayer = nextPrayer.timeInMinutes - currentTimeInMinutes;
        
        // If negative, it means next day
        if (timeUntilPrayer < 0) {
            timeUntilPrayer += (24 * 60);
        }
        
        // Convert to hours, minutes, seconds
        const hours = Math.floor(timeUntilPrayer / 60);
        const minutes = timeUntilPrayer % 60;
        const seconds = 60 - now.getSeconds(); // Countdown seconds
        
        // Update the header countdown
        const prayerLabel = document.querySelector('.prayer-label');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (prayerLabel) {
            prayerLabel.textContent = `NEXT PRAYER: ${nextPrayer.name}`;
        }
        
        if (hoursElement && minutesElement && secondsElement) {
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = (seconds === 60 ? 0 : seconds).toString().padStart(2, '0');
        }
    };
    
    // Update countdown every second
    const startCountdown = () => {
        updateCountdown();
        setInterval(updateCountdown, 1000);
    };

    // Calendar functionality
    const calendarNav = document.querySelectorAll('.nav-btn');
    const calendarHeader = document.querySelector('.calendar-header h4');
    let currentMonth = 1; // February (0-indexed)
    let currentYear = 2025;
    
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    calendarNav.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            if (index === 0) { // Previous month
                currentMonth = currentMonth === 0 ? 11 : currentMonth - 1;
                if (currentMonth === 11) currentYear--;
            } else { // Next month
                currentMonth = currentMonth === 11 ? 0 : currentMonth + 1;
                if (currentMonth === 0) currentYear++;
            }
            
            if (calendarHeader) {
                calendarHeader.textContent = `${months[currentMonth]} ${currentYear}`;
            }
        });
    });

    // Scroll progress indicator
    const createScrollProgress = () => {
        const progressBar = document.createElement('div');
        progressBar.style.position = 'fixed';
        progressBar.style.top = '0';
        progressBar.style.left = '0';
        progressBar.style.width = '0%';
        progressBar.style.height = '3px';
        progressBar.style.background = 'linear-gradient(90deg, #2c5530, #d4af37)';
        progressBar.style.zIndex = '9999';
        progressBar.style.transition = 'width 0.1s ease';
        
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.pageYOffset / scrollHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    };
    
    createScrollProgress();

    // Cursor tracking effect for mosque illustration
    const mosqueSection = document.querySelector('.hero-visual');
    
    if (mosqueSection) {
        mosqueSection.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
            
            const mosque = this.querySelector('.mosque-silhouette');
            if (mosque) {
                mosque.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
                mosque.style.transition = 'transform 0.1s ease-out';
            }
        });
        
        mosqueSection.addEventListener('mouseleave', function() {
            const mosque = this.querySelector('.mosque-silhouette');
            if (mosque) {
                mosque.style.transform = 'translate(0px, 0px) scale(1)';
                mosque.style.transition = 'transform 0.3s ease';
            }
        });
    }

    // Add loading animation
    const addLoadingScreen = () => {
        const loader = document.createElement('div');
        loader.style.position = 'fixed';
        loader.style.top = '0';
        loader.style.left = '0';
        loader.style.width = '100%';
        loader.style.height = '100%';
        loader.style.background = 'linear-gradient(135deg, #2c5530, #3d7240)';
        loader.style.display = 'flex';
        loader.style.flexDirection = 'column';
        loader.style.justifyContent = 'center';
        loader.style.alignItems = 'center';
        loader.style.zIndex = '10000';
        loader.style.transition = 'opacity 0.5s ease';
        loader.style.color = 'white';
        
        const logo = document.createElement('div');
        logo.innerHTML = '<i class="fas fa-mosque" style="font-size: 4rem; margin-bottom: 1rem; color: #d4af37;"></i>';
        
        const title = document.createElement('h2');
        title.textContent = 'United Ummah';
        title.style.marginBottom = '2rem';
        title.style.fontSize = '2rem';
        
        const spinner = document.createElement('div');
        spinner.style.width = '50px';
        spinner.style.height = '50px';
        spinner.style.border = '3px solid rgba(255, 255, 255, 0.3)';
        spinner.style.borderTop = '3px solid #d4af37';
        spinner.style.borderRadius = '50%';
        spinner.style.animation = 'spin 1s linear infinite';
        
        loader.appendChild(logo);
        loader.appendChild(title);
        loader.appendChild(spinner);
        document.body.appendChild(loader);
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }, 1500);
        });
    };
    
    addLoadingScreen();

    // Islamic greeting animation
    const addIslamicGreeting = () => {
        const greeting = document.createElement('div');
        greeting.style.position = 'fixed';
        greeting.style.top = '50%';
        greeting.style.left = '50%';
        greeting.style.transform = 'translate(-50%, -50%)';
        greeting.style.background = 'rgba(44, 85, 48, 0.95)';
        greeting.style.color = 'white';
        greeting.style.padding = '2rem 3rem';
        greeting.style.borderRadius = '15px';
        greeting.style.fontSize = '1.5rem';
        greeting.style.fontWeight = '600';
        greeting.style.zIndex = '10001';
        greeting.style.opacity = '0';
        greeting.style.transition = 'all 0.5s ease';
        greeting.innerHTML = '&#1575;&#1604;&#1587;&#1604;&#1575;&#1605; &#1593;&#1604;&#1610;&#1603;&#1605;<br><span style="font-size: 1rem; opacity: 0.8;">Peace be upon you</span>';
        
        document.body.appendChild(greeting);
        
        setTimeout(() => {
            greeting.style.opacity = '1';
            greeting.style.transform = 'translate(-50%, -50%) scale(1.05)';
        }, 2000);
        
        setTimeout(() => {
            greeting.style.opacity = '0';
            greeting.style.transform = 'translate(-50%, -50%) scale(0.95)';
            setTimeout(() => {
                greeting.remove();
            }, 500);
        }, 4000);
    };
    
    // Show greeting after page loads
    window.addEventListener('load', () => {
        setTimeout(addIslamicGreeting, 3000);
    });

    // Update prayer times on page load
    updatePrayerTimes();
    
    // Start the countdown timer
    startCountdown();
    
    // Touch-friendly enhancements for mobile
    if (isTouch) {
        // Add touch feedback for buttons
        const touchElements = document.querySelectorAll('button, .nav-link, .service-link, .social-link');
        
        touchElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
                this.style.transition = 'transform 0.1s ease';
            });
            
            element.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        });
        
        // Disable hover effects on touch devices
        const hoverElements = document.querySelectorAll('.service-card, .about-card, .event-card');
        
        hoverElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 300);
            });
        });
    }
    
    // Optimize animations for mobile
    if (isMobile) {
        // Reduce animation complexity on mobile
        const floatingElements = document.querySelectorAll('.float-item');
        floatingElements.forEach(element => {
            element.style.animation = 'none';
        });
        
        // Simplify parallax for better performance
        if (mosqueIllustration) {
            window.removeEventListener('scroll', function() {
                // Remove complex parallax on mobile
            });
        }
    }
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            // Recalculate dimensions after orientation change
            window.scrollTo(0, 0);
            
            // Close mobile menu if open
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }, 100);
    });
    
    // Improve scroll performance on mobile
    let ticking = false;
    
    function updateScrollEffects() {
        // Throttled scroll effects for better performance
        const scrollY = window.pageYOffset;
        
        // Update navbar
        if (scrollY > 100) {
            navbar.style.background = '#000000';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = '#000000';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        }
        
        ticking = false;
    }
    
    function requestScrollUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    // Use throttled scroll for better mobile performance
    if (isMobile) {
        window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    }
    
    // Initialize any additional features
    console.log('United Ummah website loaded successfully! ☪️');
    console.log(`Device type: ${isMobile ? 'Mobile' : 'Desktop'}, Touch: ${isTouch}`);
    
    // Add mobile debug info (remove in production)
    if (isMobile && window.location.search.includes('debug')) {
        const debugInfo = document.createElement('div');
        debugInfo.style.position = 'fixed';
        debugInfo.style.bottom = '10px';
        debugInfo.style.left = '10px';
        debugInfo.style.background = 'rgba(0,0,0,0.8)';
        debugInfo.style.color = 'white';
        debugInfo.style.padding = '10px';
        debugInfo.style.fontSize = '12px';
        debugInfo.style.zIndex = '10000';
        debugInfo.innerHTML = `
            Screen: ${window.innerWidth}x${window.innerHeight}<br>
            Viewport: ${document.documentElement.clientWidth}x${document.documentElement.clientHeight}<br>
            Touch: ${isTouch}<br>
            Mobile: ${isMobile}
        `;
        document.body.appendChild(debugInfo);
    }
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    .animate-in {
        animation-play-state: running !important;
    }
    
    .pulse {
        animation: pulse 2s ease-in-out infinite;
    }
    
    /* Custom scrollbar */
    ::-webkit-scrollbar {
        width: 8px;
    }
    
    ::-webkit-scrollbar-track {
        background: #f1f5f9;
    }
    
    ::-webkit-scrollbar-thumb {
        background: #2c5530;
        border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        background: #1e3a21;
    }
    
    /* Selection styling */
    ::selection {
        background: #d4af37;
        color: white;
    }
    
    ::-moz-selection {
        background: #d4af37;
        color: white;
    }
`;
document.head.appendChild(style);
