/**
 * Bhim Uday Paramedical & Veterinary Institute
 * Main JavaScript File
 * Version: 1.0
 * Author: Professional Web Developer
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== MOBILE NAVIGATION TOGGLE ==========
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
    
    // ========== STICKY NAVBAR ==========
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // ========== ACTIVE NAV LINK HIGHLIGHT ==========
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage || 
                (currentPage === '' && linkPage === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    setActiveNavLink();
    
    // ========== COURSES PAGE TAB FUNCTIONALITY ==========
    const tabBtns = document.querySelectorAll('.tab-btn');
    const courseDetails = document.querySelectorAll('.course-details');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons and content
                tabBtns.forEach(b => b.classList.remove('active'));
                courseDetails.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Show corresponding content
                const target = this.getAttribute('data-target');
                document.getElementById(target).classList.add('active');
            });
        });
    }
    
    // ========== GALLERY FILTER FUNCTIONALITY ==========
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Filter gallery items
                const filter = this.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ========== CONTACT FORM VALIDATION ==========
    const contactForm = document.getElementById('contactForm');
    const enquiryForm = document.getElementById('enquiryForm');
    
    function validateForm(form) {
        if (!form) return false;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Get all required inputs
            const requiredInputs = form.querySelectorAll('input[required], select[required], textarea[required]');
            
            // Reset previous error states
            requiredInputs.forEach(input => {
                input.style.borderColor = '#eee';
                const errorMsg = input.parentElement.querySelector('.error-message');
                if (errorMsg) errorMsg.remove();
            });
            
            // Validate each required field
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#dc3545';
                    
                    // Add error message
                    const errorMsg = document.createElement('div');
                    errorMsg.className = 'error-message';
                    errorMsg.style.color = '#dc3545';
                    errorMsg.style.fontSize = '0.85rem';
                    errorMsg.style.marginTop = '5px';
                    errorMsg.textContent = 'This field is required';
                    input.parentElement.appendChild(errorMsg);
                }
                
                // Email validation
                if (input.type === 'email' && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value.trim())) {
                        isValid = false;
                        input.style.borderColor = '#dc3545';
                        
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.style.color = '#dc3545';
                        errorMsg.style.fontSize = '0.85rem';
                        errorMsg.style.marginTop = '5px';
                        errorMsg.textContent = 'Please enter a valid email address';
                        input.parentElement.appendChild(errorMsg);
                    }
                }
                
                // Phone number validation
                if (input.type === 'tel' && input.value.trim()) {
                    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
                    if (!phoneRegex.test(input.value.trim())) {
                        isValid = false;
                        input.style.borderColor = '#dc3545';
                        
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.style.color = '#dc3545';
                        errorMsg.style.fontSize = '0.85rem';
                        errorMsg.style.marginTop = '5px';
                        errorMsg.textContent = 'Please enter a valid phone number';
                        input.parentElement.appendChild(errorMsg);
                    }
                }
            });
            
            // If form is valid, show success message and reset
            if (isValid) {
                // In a real application, you would send the form data to a server here
                // For demonstration, we'll just show a success message
                
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message';
                successMsg.style.backgroundColor = '#28a745';
                successMsg.style.color = 'white';
                successMsg.style.padding = '15px';
                successMsg.style.borderRadius = '5px';
                successMsg.style.marginTop = '20px';
                successMsg.style.textAlign = 'center';
                successMsg.innerHTML = `
                    <strong>Thank you!</strong> Your message has been sent successfully. 
                    We will contact you soon.
                `;
                
                // Remove any previous success message
                const prevMsg = form.querySelector('.success-message');
                if (prevMsg) prevMsg.remove();
                
                form.appendChild(successMsg);
                
                // Reset form after 3 seconds
                setTimeout(() => {
                    form.reset();
                    successMsg.remove();
                }, 5000);
            }
            
            return false;
        });
    }
    
    // Initialize form validation
    validateForm(contactForm);
    validateForm(enquiryForm);
    
    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal anchor links
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========== IMAGE LAZY LOADING ==========
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }
    
    // ========== CURRENT YEAR FOR FOOTER ==========
    const yearElement = document.querySelector('.current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});