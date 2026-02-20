// Inicializar AOS
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// Menu Mobile Toggle
const menuBtn = document.querySelector('.menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });
}

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
        }
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(targetId);
        
        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contador Stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const num = entry.target;
            const target = num.textContent;
            const isPlus = target.includes('+');
            const isPercent = target.includes('%');
            const value = parseInt(target.replace(/\D/g, ''));
            
            let current = 0;
            const increment = value / 50;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= value) {
                    num.textContent = value + (isPlus ? '+' : '') + (isPercent ? '%' : '');
                    clearInterval(timer);
                } else {
                    num.textContent = Math.floor(current) + (isPercent ? '%' : '');
                }
            }, 30);
            
            statsObserver.unobserve(num);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(stat => {
    statsObserver.observe(stat);
});

console.log('✅ TechParaTodos carregado!');
