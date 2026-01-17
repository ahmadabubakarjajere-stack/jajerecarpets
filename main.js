// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    console.log('Jajere Carpets Hub - Gallery Interactive Loaded');

    // Gallery Modal Elements
    const openGalleryBtn = document.getElementById('openGalleryBtn');
    const galleryModal = document.getElementById('galleryModal');
    const closeModal = document.getElementById('closeModal');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.getElementById('mainNav');
    const header = document.querySelector('.header');

    // Open Gallery Modal
    if (openGalleryBtn && galleryModal) {
        openGalleryBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Opening gallery modal');
            galleryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    } else {
        console.error('Gallery button or modal not found');
    }

    // Close Gallery Modal
    if (closeModal && galleryModal) {
        closeModal.addEventListener('click', () => {
            console.log('Closing gallery modal');
            galleryModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside content
    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) {
                galleryModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && galleryModal && galleryModal.classList.contains('active')) {
            galleryModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Mobile Menu Toggle
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
        });

        // Close menu when clicking nav link
        const navLinks = mainNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                mainNav.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50 && header) {
            header.classList.add('scrolled');
        } else if (header) {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Gallery item click - Add click feedback
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Add subtle click feedback
            item.style.transform = 'scale(0.98)';
            setTimeout(() => {
                item.style.transform = '';
            }, 200);
        });
    });

    // Gallery Contact Button
    const showContactBtn = document.getElementById('showContactBtn');
    const contactDetails = document.getElementById('contactDetails');

    if (showContactBtn && contactDetails) {
        showContactBtn.addEventListener('click', () => {
            const isShown = contactDetails.classList.contains('show');

            if (isShown) {
                contactDetails.classList.remove('show');
                showContactBtn.textContent = 'Contact Us';
            } else {
                contactDetails.classList.add('show');
                showContactBtn.textContent = 'Hide Contact';
            }
        });
    }
});
