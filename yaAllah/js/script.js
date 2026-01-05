document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // Gallery filter functionality
    const galleryTabs = document.querySelectorAll('#galleryTabs .nav-link');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all tabs
            galleryTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    item.classList.add('fade-in');
                } else if (item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    item.classList.add('fade-in');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!this.checkValidity()) {
                e.stopPropagation();
                this.classList.add('was-validated');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading"></span> Processing...';
            submitBtn.disabled = true;
            
            // Simulate booking submission (replace with actual API call)
            setTimeout(() => {
                alert('Booking submitted successfully! We will send you a confirmation email shortly.');
                window.location.href = 'index.html';
            }, 2000);
        });

        // Update booking summary dynamically
        const destinationSelect = bookingForm.querySelector('select[class*="form-select"]:first-child');
        const adultsSelect = bookingForm.querySelectorAll('select[class*="form-select"]')[4];
        const checkboxes = bookingForm.querySelectorAll('input[type="checkbox"]:not(#terms)');

        if (destinationSelect) {
            destinationSelect.addEventListener('change', updateBookingSummary);
        }
        if (adultsSelect) {
            adultsSelect.addEventListener('change', updateBookingSummary);
        }
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateBookingSummary);
        });
    }

    // Function to update booking summary
    function updateBookingSummary() {
        // This is a simplified version - you would calculate actual prices here
        const basePrice = 1299;
        let additionalServices = 0;

        // Check which services are selected
        const asuransi = document.getElementById('asuransi');
        const visa = document.getElementById('visa');
        const mobil = document.getElementById('mobil');
        const pemandu = document.getElementById('pemandu');

        if (insurance && insurance.checked) additionalServices = 300.000;
        if (visa && visa.checked) additionalServices =  500.000;
        if (car && car.checked) additionalServices =  1.500;
        if (guide && guide.checked) additionalServices = 1.000;

        const tax = Math.round((basePrice + additionalServices) * 0);
        const total = basePrice + additionalServices + tax;

        // Update the summary (you'd need to add IDs to these elements)
        console.log('Updated booking:', { basePrice, additionalServices, tax, total });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });

    // Date picker restrictions (for booking form)
    const departureDateInput = document.querySelector('input[type="date"]');
    if (departureDateInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        departureDateInput.setAttribute('min', today);
        
        const returnDateInput = document.querySelectorAll('input[type="date"]')[1];
        if (returnDateInput) {
            returnDateInput.setAttribute('min', today);
            
            // Update return date minimum when departure date changes
            departureDateInput.addEventListener('change', function() {
                returnDateInput.setAttribute('min', this.value);
            });
        }
    }

    
    // Image lazy loading fallback
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading
        console.log('Lazy loading supported');
    } else {
        // Fallback for browsers that don't support lazy loading
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    }

    // Mobile menu close on link click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });

    console.log('DiegoTheTravel website loaded successfully!');
});

// Search functionality (simplified)
function searchDestinations(query) {
    console.log('Searching for:', query);
    // Add your search logic here
}

// Price calculator
function calculatePrice(destination, adults, children, services) {
    const basePrices = {
        'bali': 799,
        'paris': 1299,
        'swiss': 1899,
        'maldives': 2499,
        'tokyo': 1599
    };
    
    let basePrice = basePrices[destination.toLowerCase()] || 1000;
    let total = basePrice * adults + (basePrice * 0.7 * children);
    
    services.forEach(service => {
        total += service.price;
    });
    
    return total;
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}
