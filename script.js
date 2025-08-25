// C3D Ilhabela - JavaScript Interativo

// Configuração das imagens
const imageConfig = {
    'nav-logo': '/home/ubuntu/upload/C#DPNG.png',
    'hero-logo': '/home/ubuntu/upload/C#DPNG.png',
    'hero-bg': '/home/ubuntu/upload/CapturadeTela2025-08-22às08.53.44.png',
    'couple-image': '/home/ubuntu/upload/CapturadeTela2025-08-22às08.52.33.png',
    'about-logo': '/home/ubuntu/upload/C#DPNG.png',
    'room-image': '/home/ubuntu/upload/CapturadeTela2025-08-22às08.52.05.png',
    'quote-logo': '/home/ubuntu/upload/C#DPNG.png',
    'method-logo': '/home/ubuntu/upload/C#DPNG.png',
    'target-logo': '/home/ubuntu/upload/C#DPNG.png',
    'reasons-logo': '/home/ubuntu/upload/C#DPNG.png',
    'exp-logo': '/home/ubuntu/upload/C#DPNG.png',
    'beach-image': '/home/ubuntu/upload/CapturadeTela2025-08-22às08.52.48.png',
    'fire-image': '/home/ubuntu/upload/CapturadeTela2025-08-22às08.53.00.png',
    'test-logo': '/home/ubuntu/upload/C#DPNG.png',
    'cond-logo': '/home/ubuntu/upload/C#DPNG.png',
    'conductors-image': '/home/ubuntu/upload/CapturadeTela2025-08-22às08.51.43.png',
    'sched-logo': '/home/ubuntu/upload/C#DPNG.png',
    'inv-logo': '/home/ubuntu/upload/C#DPNG.png',
    'urg-logo': '/home/ubuntu/upload/C#DPNG.png',
    'reg-logo': '/home/ubuntu/upload/C#DPNG.png',
    'footer-logo': '/home/ubuntu/upload/C#DPNG.png'
};

// Função para converter imagem para base64
async function imageToBase64(imagePath) {
    try {
        const response = await fetch(imagePath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const blob = await response.blob();
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    } catch (error) {
        console.error('Erro ao carregar imagem:', imagePath, error);
        return null;
    }
}

// Função para carregar todas as imagens
async function loadImages() {
    const loadingPromises = Object.entries(imageConfig).map(async ([elementId, imagePath]) => {
        try {
            const base64 = await imageToBase64(imagePath);
            if (base64) {
                const element = document.getElementById(elementId);
                if (element) {
                    element.src = base64;
                    element.style.opacity = '0';
                    element.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        element.style.opacity = '1';
                    }, 100);
                }
            }
        } catch (error) {
            console.error(`Erro ao carregar imagem para ${elementId}:`, error);
        }
    });

    await Promise.all(loadingPromises);
}

// Navegação responsiva
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navToggle = document.querySelector('.nav-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }

    init() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupSmoothScroll();
    }

    setupScrollEffect() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                this.navbar.style.background = 'rgba(248, 250, 252, 0.98)';
                this.navbar.style.backdropFilter = 'blur(20px)';
                this.navbar.style.boxShadow = '0 4px 20px rgba(14, 165, 233, 0.15)';
            } else {
                this.navbar.style.background = 'rgba(248, 250, 252, 0.95)';
                this.navbar.style.backdropFilter = 'blur(20px)';
                this.navbar.style.boxShadow = 'none';
            }
            
            // Hide/show navbar on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                this.navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        });
    }

    setupMobileMenu() {
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
                this.navToggle.classList.toggle('active');
            });
        }

        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                this.navToggle.classList.remove('active');
            });
        });
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Animações de entrada
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupCounterAnimations();
        this.setupParallaxEffect();
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    
                    // Trigger counter animation if it's a stat number
                    if (entry.target.classList.contains('stat-number')) {
                        this.animateCounter(entry.target);
                    }
                }
            });
        }, this.observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll(`
            .section-header,
            .method-card,
            .target-card,
            .experience-card,
            .reason-item,
            .timeline-item,
            .testimonial-card,
            .stat-item,
            .gallery-item
        `);

        animateElements.forEach(el => observer.observe(el));
    }

    setupCounterAnimations() {
        this.counters = document.querySelectorAll('.stat-number');
    }

    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            const suffix = element.textContent.includes('+') ? '+' : '';
            element.textContent = Math.floor(current) + suffix;
        }, 16);
    }

    setupParallaxEffect() {
        const parallaxElements = document.querySelectorAll('.hero-bg-image');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach(element => {
                element.style.transform = `translateY(${rate}px)`;
            });
        });
    }
}

// Efeitos interativos nos cards
class CardEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupTiltEffect();
        this.setupHoverEffects();
    }

    setupTiltEffect() {
        const cards = document.querySelectorAll('.method-card, .experience-card, .target-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    setupHoverEffects() {
        const imageContainers = document.querySelectorAll('.image-container, .gallery-item');
        
        imageContainers.forEach(container => {
            container.addEventListener('mouseenter', () => {
                const image = container.querySelector('img');
                if (image) {
                    image.style.transform = 'scale(1.05)';
                }
            });
            
            container.addEventListener('mouseleave', () => {
                const image = container.querySelector('img');
                if (image) {
                    image.style.transform = 'scale(1)';
                }
            });
        });
    }
}

// Gerenciador de formulários e CTAs
class CTAManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupCTAButtons();
        this.setupWhatsAppIntegration();
    }

    setupCTAButtons() {
        const ctaButtons = document.querySelectorAll('.btn-primary');
        
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Add ripple effect
                this.createRipple(e, button);
                
                // Track conversion
                this.trackConversion('cta_click', {
                    button_text: button.textContent.trim(),
                    section: this.getSection(button)
                });
            });
        });
    }

    setupWhatsAppIntegration() {
        const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
        
        whatsappButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                const message = encodeURIComponent(
                    'Olá! Tenho interesse no C3D - Casa Di Sirena (24 a 26 de outubro). Gostaria de mais informações sobre as vagas disponíveis.'
                );
                
                const whatsappUrl = `https://wa.me/5531999326669?text=${message}`;
                window.open(whatsappUrl, '_blank');
                
                this.trackConversion('whatsapp_click');
            });
        });
    }

    createRipple(event, button) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    getSection(element) {
        const section = element.closest('section');
        return section ? section.id || section.className.split(' ')[0] : 'unknown';
    }

    trackConversion(event, data = {}) {
        // Analytics tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', event, data);
        }
        
        console.log('Conversion tracked:', event, data);
    }
}

// Otimizações de performance
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.setupLazyLoading();
        this.setupImageOptimization();
        this.setupPreloading();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    setupImageOptimization() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
            
            img.addEventListener('error', () => {
                img.style.display = 'none';
                console.warn('Falha ao carregar imagem:', img.src);
            });
        });
    }

    setupPreloading() {
        // Preload critical images
        const criticalImages = [
            '/home/ubuntu/upload/C#DPNG.png',
            '/home/ubuntu/upload/CapturadeTela2025-08-22às08.53.44.png'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
}

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Carregar imagens primeiro
    loadImages().then(() => {
        console.log('Todas as imagens foram carregadas');
    });

    // Inicializar componentes
    new Navigation();
    new ScrollAnimations();
    new CardEffects();
    new CTAManager();
    new PerformanceOptimizer();

    // Adicionar classe para animações CSS
    document.body.classList.add('loaded');
});

// Adicionar estilos para ripple effect
const rippleStyles = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .loaded {
        opacity: 1;
    }

    body {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);

