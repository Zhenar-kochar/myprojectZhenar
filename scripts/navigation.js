document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.main-nav');
    const body = document.body;

    if (hamburger && nav) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
    }

    document.addEventListener('click', (e) => {
        if (nav && nav.classList.contains('active') &&
            !e.target.closest('.main-nav') &&
            !e.target.closest('.hamburger')) {

            if (hamburger) hamburger.classList.remove('active');
            nav.classList.remove('active');
            if (body) body.classList.remove('menu-open');
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav && nav.classList.contains('active')) {
            if (hamburger) hamburger.classList.remove('active');
            nav.classList.remove('active');
            if (body) body.classList.remove('menu-open');
        }
    });

    try {
        let path = window.location.pathname;
        let currentPage = path.split('/').pop();

        if (currentPage === '' || currentPage === 'index.html') {
            currentPage = 'home.html';
        }

        const activeLink = document.querySelector(`.main-nav a[href$="${currentPage}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        } else {
            const navLinks = document.querySelectorAll('.main-nav a');
            navLinks.forEach(link => {
                if (currentPage !== '' && link.getAttribute('href').includes(currentPage)) {
                    link.classList.add('active');
                } else if (currentPage === 'home.html' && (link.getAttribute('href') === 'home.html' || link.getAttribute('href') === './' || link.getAttribute('href') === '/')) {
                
                     link.classList.add('active');
                }
            });
            if (!document.querySelector('.main-nav a.active') && (path === '/' || path.endsWith('index.html') || path.endsWith('home.html'))) {
                 const homeLink = document.querySelector('.main-nav a[href="home.html"]');
                 if (homeLink) homeLink.classList.add('active');
            }
        }

    } catch (error) {
        console.error("Error setting active navigation item:", error);
    }


    const animatedElements = document.querySelectorAll('.fade-in, .slide-in');

    if (animatedElements.length > 0 && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            {
                threshold: 0.1,     
                rootMargin: '0px 0px -50px 0px'
            }
        );

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(element => {
            element.classList.add('visible'); 
        });
    }
});