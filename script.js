// 1. Mobile Side Panel Navigation
function toggleMenu(forceClose = false) {
    const navList = document.getElementById('nav-list');
    const backdrop = document.querySelector('.nav-backdrop');
    const menuToggle = document.querySelector('.menu-toggle');

    if (!navList) return;

    const shouldOpen = forceClose ? false : !navList.classList.contains('show');
    navList.classList.toggle('show', shouldOpen);
    document.body.classList.toggle('panel-open', shouldOpen);

    if (backdrop) backdrop.classList.toggle('show', shouldOpen);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        const closeButton = navList.querySelector('.nav-close button');
        if (closeButton) closeButton.focus();
    } else if (menuToggle) {
        menuToggle.focus();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const navList = document.getElementById('nav-list');
    const menuToggle = document.querySelector('.menu-toggle');

    if (navList) {
        navList.setAttribute('aria-label', 'Primary navigation');

        if (!navList.querySelector('.nav-close')) {
            const closeItem = document.createElement('li');
            closeItem.className = 'nav-close';
            closeItem.innerHTML = '<button type="button" aria-label="Close navigation menu">&times;</button>';
            closeItem.querySelector('button').addEventListener('click', () => toggleMenu(true));
            navList.prepend(closeItem);
        }

        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => toggleMenu(true));
        });
    }

    if (menuToggle) {
        menuToggle.setAttribute('aria-controls', 'nav-list');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    if (!document.querySelector('.nav-backdrop')) {
        const backdrop = document.createElement('button');
        backdrop.type = 'button';
        backdrop.className = 'nav-backdrop';
        backdrop.setAttribute('aria-label', 'Close navigation menu');
        backdrop.addEventListener('click', () => toggleMenu(true));
        document.body.appendChild(backdrop);
    }

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') toggleMenu(true);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) toggleMenu(true);
    });

    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('nav a');
    if ('IntersectionObserver' in window && sections.length) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                    });
                }
            });
        }, { rootMargin: '-30% 0px -60% 0px' });
        sections.forEach(section => observer.observe(section));
    }
});

// 2. Academics Course Filter (Used on academics.html)
function filterCourses(category, btnElement) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    const cards = document.querySelectorAll('.course-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }       
    });
}

// 3. Admissions Tuition Calculator (Used on admissions.html)
function calculateFee() {
    const programSelect = document.getElementById('program-select');
    const hostelCheck = document.getElementById('hostel-check');
    const feeOutput = document.getElementById('fee-output');

    if (programSelect && hostelCheck && feeOutput) {
        const baseFee = parseInt(programSelect.value);
        const includeHostel = hostelCheck.checked;
        const total = includeHostel ? baseFee + 20000 : baseFee;
        feeOutput.textContent = total.toLocaleString();
    }
}

// 4. Contact Form Handler (Used on contact.html)
function handleContactSubmit(event) {
    event.preventDefault();
    const feedback = document.getElementById('form-feedback');
    const form = document.getElementById('contact-form');

    if (feedback && form) {
        feedback.style.display = 'block';
        form.reset();

        setTimeout(() => {
            feedback.style.display = 'none';
        }, 5000);
    }
}
