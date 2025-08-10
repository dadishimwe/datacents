// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initTabs();
    initSmoothScrolling();
    initFeatureImportanceChart();
    initNavbarScroll();
    initAnimations();
    
    // Tab functionality
    function initTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanes = document.querySelectorAll('.tab-pane');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                
                // Remove active class from all buttons and panes
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                
                // Add active class to clicked button and corresponding pane
                button.classList.add('active');
                document.getElementById(targetTab).classList.add('active');
            });
        });
    }
    
    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Feature Importance Chart
    function initFeatureImportanceChart() {
        const ctx = document.getElementById('importanceChart');
        
        if (!ctx) return;
        
        // Feature importance data based on the research findings
        const data = {
            labels: [
                'Interest Rate',
                'Loan Grade',
                'FICO Score',
                'Debt-to-Income Ratio',
                'Annual Income',
                'Loan Amount',
                'Credit History Length',
                'Employment Length',
                'Home Ownership',
                'Verification Status'
            ],
            datasets: [{
                label: 'Feature Importance Score',
                data: [0.85, 0.78, 0.72, 0.68, 0.65, 0.58, 0.52, 0.48, 0.42, 0.38],
                backgroundColor: [
                    'rgba(0, 102, 204, 0.8)',
                    'rgba(0, 102, 204, 0.75)',
                    'rgba(0, 102, 204, 0.7)',
                    'rgba(0, 102, 204, 0.65)',
                    'rgba(0, 102, 204, 0.6)',
                    'rgba(0, 102, 204, 0.55)',
                    'rgba(0, 102, 204, 0.5)',
                    'rgba(0, 102, 204, 0.45)',
                    'rgba(0, 102, 204, 0.4)',
                    'rgba(0, 102, 204, 0.35)'
                ],
                borderColor: 'rgba(0, 102, 204, 1)',
                borderWidth: 1,
                borderRadius: 4,
                borderSkipped: false,
            }]
        };
        
        const config = {
            type: 'bar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `Importance: ${context.parsed.x.toFixed(3)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 1,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            color: '#666666'
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#666666',
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        };
        
        new Chart(ctx, config);
    }
    
    // Navbar scroll effect
    function initNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add shadow and background opacity based on scroll
            if (scrollTop > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // Intersection Observer for animations
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe all sections and cards
        const animatedElements = document.querySelectorAll('.section, .methodology-card, .team-member');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
    
    // Add typing effect to hero title
    function initTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }
    
    // Initialize typing effect
    initTypingEffect();
    
    // Add hover effects to code windows
    function initCodeWindowEffects() {
        const codeWindows = document.querySelectorAll('.code-window');
        
        codeWindows.forEach(window => {
            window.addEventListener('mouseenter', () => {
                window.style.transform = 'translateY(-5px)';
                window.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
            });
            
            window.addEventListener('mouseleave', () => {
                window.style.transform = 'translateY(0)';
                window.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
            });
        });
    }
    
    // Initialize code window effects
    initCodeWindowEffects();
    
    // Add copy functionality to code blocks
    function initCodeCopy() {
        const codeBlocks = document.querySelectorAll('pre code');
        
        codeBlocks.forEach(block => {
            const copyButton = document.createElement('button');
            copyButton.textContent = 'Copy';
            copyButton.className = 'copy-btn';
            copyButton.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                background: rgba(255, 255, 255, 0.1);
                border: 1px solid rgba(255, 255, 255, 0.2);
                color: #d4d4d4;
                padding: 5px 10px;
                border-radius: 4px;
                font-size: 12px;
                cursor: pointer;
                transition: all 0.3s ease;
            `;
            
            copyButton.addEventListener('mouseenter', () => {
                copyButton.style.background = 'rgba(255, 255, 255, 0.2)';
            });
            
            copyButton.addEventListener('mouseleave', () => {
                copyButton.style.background = 'rgba(255, 255, 255, 0.1)';
            });
            
            copyButton.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(block.textContent);
                    copyButton.textContent = 'Copied!';
                    setTimeout(() => {
                        copyButton.textContent = 'Copy';
                    }, 2000);
                } catch (err) {
                    console.error('Failed to copy text: ', err);
                }
            });
            
            // Add relative positioning to the pre element
            const preElement = block.parentElement;
            preElement.style.position = 'relative';
            preElement.appendChild(copyButton);
        });
    }
    
    // Initialize code copy functionality
    initCodeCopy();
    
    // Add statistics counter animation
    function initStatsCounter() {
        const stats = document.querySelectorAll('.stat-number');
        
        const animateCounter = (element, target) => {
            let current = 0;
            const increment = target / 50; // Animate over 50 steps
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                if (target >= 1) {
                    element.textContent = Math.floor(current).toLocaleString();
                } else {
                    element.textContent = current.toFixed(2);
                }
            }, 30);
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseFloat(entry.target.textContent.replace(/[^\d.]/g, ''));
                    animateCounter(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => observer.observe(stat));
    }
    
    // Initialize stats counter
    initStatsCounter();
    
    // Add mobile menu functionality
    function initMobileMenu() {
        const navbar = document.querySelector('.navbar');
        const navMenu = document.querySelector('.nav-menu');
        
        // Create mobile menu button
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.innerHTML = '☰';
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--text-primary);
            cursor: pointer;
            padding: 0.5rem;
        `;
        
        // Add mobile menu button to navbar
        const navContainer = document.querySelector('.nav-container');
        navContainer.appendChild(mobileMenuBtn);
        
        // Mobile menu toggle
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        navMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                navMenu.classList.remove('active');
            }
        });
        
        // Show mobile menu button on small screens
        const mediaQuery = window.matchMedia('(max-width: 768px)');
        
        function handleMobileMenu(e) {
            if (e.matches) {
                mobileMenuBtn.style.display = 'block';
                navMenu.style.cssText = `
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: white;
                    flex-direction: column;
                    padding: 1rem;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    display: none;
                `;
            } else {
                mobileMenuBtn.style.display = 'none';
                navMenu.style.cssText = '';
                navMenu.classList.remove('active');
            }
        }
        
        mediaQuery.addListener(handleMobileMenu);
        handleMobileMenu(mediaQuery);
    }
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Add loading animation
    function initLoadingAnimation() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        `;
        
        loader.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 2rem; margin-bottom: 1rem;">💰</div>
                <div style="font-size: 1.5rem; font-weight: 600; color: var(--accent-color);">DataCents</div>
                <div style="margin-top: 1rem; color: var(--text-secondary);">Loading...</div>
            </div>
        `;
        
        document.body.appendChild(loader);
        
        // Remove loader after page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }, 1000);
        });
    }
    
    // Initialize loading animation
    initLoadingAnimation();
});

// Add CSS for mobile menu
const mobileMenuCSS = `
@media (max-width: 768px) {
    .nav-menu.active {
        display: flex !important;
    }
    
    .nav-menu li {
        margin: 0.5rem 0;
    }
}
`;

// Inject mobile menu CSS
const style = document.createElement('style');
style.textContent = mobileMenuCSS;
document.head.appendChild(style); 
