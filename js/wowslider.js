// WowSlider JavaScript for LeoAnime

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('wowslider-container');
    if (!slider) return;

    const imagesList = slider.querySelector('.ws_images ul');
    const bullets = slider.querySelectorAll('.ws_bullets a');
    const images = slider.querySelectorAll('.ws_images li');
    
    let currentSlide = 0;
    let isPlaying = true;
    let slideInterval;

    // Initialize slider
    function initSlider() {
        if (images.length === 0) return;
        
        // Set up bullets click handlers
        bullets.forEach((bullet, index) => {
            bullet.addEventListener('click', function(e) {
                e.preventDefault();
                goToSlide(index);
            });
        });

        // Add navigation arrows
        addNavigationArrows();
        
        // Start auto-play
        startAutoPlay();
        
        // Pause on hover
        slider.addEventListener('mouseenter', pauseAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
        
        // Keyboard navigation
        slider.addEventListener('keydown', handleKeyboard);
        
        // Touch/swipe support
        addTouchSupport();
        
        // Update active bullet
        updateActiveBullet();
    }

    // Go to specific slide
    function goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= images.length) return;
        
        currentSlide = slideIndex;
        const translateX = -(slideIndex * 25); // 25% per slide for 4 slides
        
        if (imagesList) {
            imagesList.style.transform = `translateX(${translateX}%)`;
            imagesList.style.transition = 'transform 0.5s ease-in-out';
        }
        
        updateActiveBullet();
    }

    // Next slide
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % images.length;
        goToSlide(nextIndex);
    }

    // Previous slide
    function prevSlide() {
        const prevIndex = (currentSlide - 1 + images.length) % images.length;
        goToSlide(prevIndex);
    }

    // Update active bullet
    function updateActiveBullet() {
        bullets.forEach((bullet, index) => {
            bullet.classList.toggle('active', index === currentSlide);
        });
    }

    // Start auto-play
    function startAutoPlay() {
        if (!isPlaying) return;
        
        slideInterval = setInterval(() => {
            nextSlide();
        }, 3000); // 3 seconds per slide
    }

    // Pause auto-play
    function pauseAutoPlay() {
        clearInterval(slideInterval);
    }

    // Resume auto-play
    function resumeAutoPlay() {
        if (isPlaying) {
            startAutoPlay();
        }
    }

    // Add navigation arrows
    function addNavigationArrows() {
        const prevArrow = document.createElement('button');
        prevArrow.className = 'ws_prev';
        prevArrow.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevArrow.setAttribute('aria-label', 'Previous slide');
        prevArrow.addEventListener('click', prevSlide);

        const nextArrow = document.createElement('button');
        nextArrow.className = 'ws_next';
        nextArrow.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextArrow.setAttribute('aria-label', 'Next slide');
        nextArrow.addEventListener('click', nextSlide);

        slider.appendChild(prevArrow);
        slider.appendChild(nextArrow);
    }

    // Keyboard navigation
    function handleKeyboard(e) {
        switch(e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                prevSlide();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextSlide();
                break;
            case ' ':
            case 'Enter':
                e.preventDefault();
                isPlaying = !isPlaying;
                if (isPlaying) {
                    startAutoPlay();
                } else {
                    pauseAutoPlay();
                }
                break;
            case 'Home':
                e.preventDefault();
                goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                goToSlide(images.length - 1);
                break;
        }
    }

    // Touch/swipe support
    function addTouchSupport() {
        let startX = 0;
        let startY = 0;
        let endX = 0;
        let endY = 0;
        let minSwipeDistance = 50;

        slider.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            pauseAutoPlay();
        });

        slider.addEventListener('touchmove', function(e) {
            e.preventDefault(); // Prevent scrolling
        });

        slider.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            
            // Check if horizontal swipe is longer than vertical
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                if (Math.abs(deltaX) > minSwipeDistance) {
                    if (deltaX > 0) {
                        prevSlide();
                    } else {
                        nextSlide();
                    }
                }
            }
            
            resumeAutoPlay();
        });
    }

    // Intersection Observer for performance
    function setupIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!isPlaying) {
                            isPlaying = true;
                            startAutoPlay();
                        }
                    } else {
                        pauseAutoPlay();
                    }
                });
            }, {
                threshold: 0.5
            });

            observer.observe(slider);
        }
    }

    // Preload images
    function preloadImages() {
        images.forEach(img => {
            const image = img.querySelector('img');
            if (image && image.dataset.src) {
                image.src = image.dataset.src;
            }
        });
    }

    // Add loading state
    function addLoadingState() {
        const imageElements = slider.querySelectorAll('.ws_images img');
        let loadedCount = 0;
        
        imageElements.forEach(img => {
            if (img.complete) {
                loadedCount++;
            } else {
                img.addEventListener('load', () => {
                    loadedCount++;
                    if (loadedCount === imageElements.length) {
                        slider.classList.remove('loading');
                    }
                });
            }
        });
        
        if (loadedCount === imageElements.length) {
            slider.classList.remove('loading');
        } else {
            slider.classList.add('loading');
        }
    }

    // Add ARIA attributes for accessibility
    function setupAccessibility() {
        slider.setAttribute('role', 'region');
        slider.setAttribute('aria-label', 'Featured anime carousel');
        
        const imagesList = slider.querySelector('.ws_images ul');
        if (imagesList) {
            imagesList.setAttribute('role', 'list');
        }
        
        images.forEach((img, index) => {
            img.setAttribute('role', 'listitem');
            img.setAttribute('aria-label', `Slide ${index + 1} of ${images.length}`);
        });
        
        bullets.forEach((bullet, index) => {
            bullet.setAttribute('role', 'button');
            bullet.setAttribute('aria-label', `Go to slide ${index + 1}`);
        });
    }

    // Handle window resize
    function handleResize() {
        // Recalculate positions on resize
        goToSlide(currentSlide);
    }

    // Initialize everything
    function init() {
        setupAccessibility();
        addLoadingState();
        preloadImages();
        initSlider();
        setupIntersectionObserver();
        
        window.addEventListener('resize', handleResize);
    }

    // Start initialization
    init();

    // Public API
    window.LeoAnimeSlider = {
        goToSlide: goToSlide,
        nextSlide: nextSlide,
        prevSlide: prevSlide,
        play: function() {
            isPlaying = true;
            startAutoPlay();
        },
        pause: function() {
            isPlaying = false;
            pauseAutoPlay();
        },
        getCurrentSlide: function() {
            return currentSlide;
        },
        getTotalSlides: function() {
            return images.length;
        }
    };
});

// Additional utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle page visibility change
document.addEventListener('visibilitychange', function() {
    if (window.LeoAnimeSlider) {
        if (document.hidden) {
            window.LeoAnimeSlider.pause();
        } else {
            window.LeoAnimeSlider.play();
        }
    }
});

// Handle reduced motion preference
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.addEventListener('DOMContentLoaded', function() {
        const slider = document.getElementById('wowslider-container');
        if (slider && window.LeoAnimeSlider) {
            window.LeoAnimeSlider.pause();
        }
    });
}
