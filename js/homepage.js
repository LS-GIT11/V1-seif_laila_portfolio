const mobileToggle = document.querySelector('.mobile-menu-toggle');
const mobilePanel = document.querySelector('.mobile-panel');
const navLinks = Array.from(document.querySelectorAll('[data-nav-target]'));
const sectionAnchors = Array.from(document.querySelectorAll('.section-anchor[id]'));

if (mobileToggle && mobilePanel) {
    mobileToggle.addEventListener('click', () => {
        const willOpen = !mobilePanel.classList.contains('is-open');
        mobilePanel.classList.toggle('is-open', willOpen);
        mobilePanel.setAttribute('aria-hidden', String(!willOpen));
        mobileToggle.setAttribute('aria-expanded', String(willOpen));
        document.body.classList.toggle('has-mobile-nav-open', willOpen);
    });
}

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (mobilePanel && mobilePanel.classList.contains('is-open')) {
            mobilePanel.classList.remove('is-open');
            mobilePanel.setAttribute('aria-hidden', 'true');
            if (mobileToggle) {
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
            document.body.classList.remove('has-mobile-nav-open');
        }
    });
});

const navGroups = {
    desktop: Array.from(document.querySelectorAll('.sidebar-nav [data-nav-target]')),
    mobile: Array.from(document.querySelectorAll('.mobile-nav [data-nav-target]'))
};

function setActiveNav(targetId) {
    Object.values(navGroups).forEach((group) => {
        group.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.navTarget === targetId);
        });
    });
}

if (sectionAnchors.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        const visibleEntry = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
            setActiveNav(visibleEntry.target.id);
        }
    }, {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.2, 0.4, 0.7]
    });

    sectionAnchors.forEach((section) => observer.observe(section));
}

window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobilePanel && mobilePanel.classList.contains('is-open')) {
        mobilePanel.classList.remove('is-open');
        mobilePanel.setAttribute('aria-hidden', 'true');
        if (mobileToggle) {
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
        document.body.classList.remove('has-mobile-nav-open');
    }
});
