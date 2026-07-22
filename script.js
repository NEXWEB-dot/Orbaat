document.addEventListener('DOMContentLoaded', () => {
    // --- Drawer Functionality ---
    const backdrop = document.getElementById('backdrop');
    
    // Toggles
    const menuBtn = document.getElementById('menu-btn');
    const searchBtn = document.getElementById('search-btn');
    const cartBtn = document.getElementById('cart-btn');
    // For user btn, we could just open the cart or login drawer. We'll reuse cart drawer for simplicity or keep it empty.
    const userBtn = document.getElementById('user-btn'); 

    // Drawers
    const menuDrawer = document.getElementById('menu-drawer');
    const searchDrawer = document.getElementById('search-drawer');
    const cartDrawer = document.getElementById('cart-drawer');

    // Close buttons
    const closeBtns = document.querySelectorAll('.close-drawer');
    
    let activeDrawer = null;

    function openDrawer(drawer) {
        if (activeDrawer) {
            closeDrawer(activeDrawer);
        }
        drawer.classList.add('active');
        backdrop.classList.add('active');
        activeDrawer = drawer;
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeDrawer() {
        if (activeDrawer) {
            activeDrawer.classList.remove('active');
            backdrop.classList.remove('active');
            activeDrawer = null;
            document.body.style.overflow = ''; // Restore scrolling
        }
    }

    if(menuBtn) menuBtn.addEventListener('click', () => openDrawer(menuDrawer));
    if(searchBtn) searchBtn.addEventListener('click', () => {
        openDrawer(searchDrawer);
        setTimeout(() => {
            const input = searchDrawer.querySelector('input');
            if(input) input.focus();
        }, 100);
    });
    if(cartBtn) cartBtn.addEventListener('click', () => openDrawer(cartDrawer));
    if(userBtn) userBtn.addEventListener('click', () => openDrawer(cartDrawer)); // Mapping user to cart drawer for now

    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeDrawer);
    });

    backdrop.addEventListener('click', closeDrawer);


    // --- Hero Slider Functionality ---
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('hero-dots');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        
        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        
        const dots = document.querySelectorAll('.dot');
        
        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            goToSlide(next);
        }
        
        function prevSlide() {
            let prev = currentSlide - 1;
            if (prev < 0) prev = slides.length - 1;
            goToSlide(prev);
        }
        
        if(nextBtn) nextBtn.addEventListener('click', nextSlide);
        if(prevBtn) prevBtn.addEventListener('click', prevSlide);
        
        // Auto advance
        let sliderInterval = setInterval(nextSlide, 5000);
        
        // Pause on hover
        const slider = document.getElementById('hero-slider');
        if(slider) {
            slider.addEventListener('mouseenter', () => clearInterval(sliderInterval));
            slider.addEventListener('mouseleave', () => {
                sliderInterval = setInterval(nextSlide, 5000);
            });
        }
    }
});
