document.addEventListener('DOMContentLoaded', () => {
    // Modal Logic
    const bookBtn = document.getElementById('bookBtn');
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close-btn');
    const bookingForm = document.getElementById('bookingForm');

    function openModal() {
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    bookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Form Submission
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Booking...';
        btn.style.opacity = '0.7';

        // Simulate API call
        setTimeout(() => {
            btn.innerText = 'Success! ✓';
            btn.style.background = '#10B981';
            
            setTimeout(() => {
                closeModal();
                btn.innerText = originalText;
                btn.style.background = ''; // Reset
                btn.style.opacity = '1';
                bookingForm.reset();
            }, 1500);
        }, 1000);
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });

    // Floating cards animation sync (optional adjustment could go here)
    console.log("HealthHub App Initialized 🚀");
});
