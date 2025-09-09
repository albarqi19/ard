// Presentation App JavaScript
class PresentationApp {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 14;
        this.slides = document.querySelectorAll('.slide');
        this.slidesContainer = document.getElementById('slidesContainer');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.progressFill = document.getElementById('progressFill');
        this.currentSlideElement = document.getElementById('currentSlide');
        this.totalSlidesElement = document.getElementById('totalSlides');
        this.slideDotsContainer = document.getElementById('slideDots');
        
        this.init();
    }

    init() {
        this.createSlideDots();
        this.updateSlideCounter();
        this.updateProgress();
        this.attachEventListeners();
        this.updateNavButtons();
        
        // Add animation class to first slide content
        setTimeout(() => {
            const activeSlide = document.querySelector('.slide.active .slide-content');
            if (activeSlide) {
                activeSlide.style.animation = 'slideInUp 0.8s ease-out';
            }
        }, 100);
    }

    createSlideDots() {
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => this.goToSlide(i));
            this.slideDotsContainer.appendChild(dot);
        }
    }

    updateSlideCounter() {
        this.currentSlideElement.textContent = this.currentSlide + 1;
        this.totalSlidesElement.textContent = this.totalSlides;
    }

    updateProgress() {
        const progressPercentage = ((this.currentSlide + 1) / this.totalSlides) * 100;
        this.progressFill.style.width = `${progressPercentage}%`;
    }

    updateSlideDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }

    updateNavButtons() {
        this.prevBtn.disabled = this.currentSlide === 0;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
    }

    goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= this.totalSlides) return;
        
        const previousSlide = this.currentSlide;
        this.currentSlide = slideIndex;
        
        // Remove all classes from slides
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev', 'next');
            
            if (index === this.currentSlide) {
                slide.classList.add('active');
            } else if (index < this.currentSlide) {
                slide.classList.add('prev');
            } else {
                slide.classList.add('next');
            }
        });
        
        this.updateSlideCounter();
        this.updateProgress();
        this.updateSlideDots();
        this.updateNavButtons();
        
        // Add slide animation
        this.animateSlideContent();
    }

    animateSlideContent() {
        const activeSlideContent = document.querySelector('.slide.active .slide-content');
        if (activeSlideContent) {
            // Remove existing animation
            activeSlideContent.style.animation = 'none';
            
            // Trigger reflow
            activeSlideContent.offsetHeight;
            
            // Add animation back
            activeSlideContent.style.animation = 'slideInUp 0.8s ease-out';
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    prevSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    attachEventListeners() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                case 'PageDown':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                case 'PageUp':
                    e.preventDefault();
                    this.prevSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
            }
        });
        
        // Touch/swipe navigation for mobile
        this.setupTouchNavigation();
        
        // CTA buttons functionality
        this.setupCTAButtons();
        
        // Window resize handler
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    setupTouchNavigation() {
        let touchStartX = 0;
        let touchEndX = 0;
        let touchStartY = 0;
        let touchEndY = 0;
        
        this.slidesContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });
        
        this.slidesContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;
            
            // Only handle horizontal swipes (ignore vertical scrolling)
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    // Swipe right (previous slide)
                    this.prevSlide();
                } else {
                    // Swipe left (next slide)
                    this.nextSlide();
                }
            }
        }, { passive: true });
    }

    setupCTAButtons() {
        // Wait for DOM to be fully loaded
        setTimeout(() => {
            const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
            
            ctaButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    const buttonText = button.textContent.trim();
                    
                    if (buttonText.includes('تواصل')) {
                        // Contact action
                        this.showContactInfo();
                    } else if (buttonText.includes('عرض')) {
                        // Demo request action
                        this.showDemoRequest();
                    }
                });
            });
        }, 500);
    }

    showContactInfo() {
        // Create a simple modal for contact information
        const modal = this.createModal('تواصل معنا', `
            <div style="text-align: center; padding: 20px;">
                <p>نحن هنا لمساعدتك في رحلتك مع منصة غرب</p>
                <div style="margin: 20px 0;">
                    <p><strong>📧 البريد الإلكتروني:</strong> info@gharb-platform.com</p>
                    <p><strong>📱 الهاتف:</strong> +966 50 123 4567</p>
                    <p><strong>🌐 الموقع:</strong> www.gharb-platform.com</p>
                    <p><strong>📍 العنوان:</strong> الرياض، المملكة العربية السعودية</p>
                </div>
                <p style="font-size: 14px; color: var(--color-text-secondary); margin-top: 20px;">
                    أوقات العمل: من الأحد إلى الخميس، 9:00 ص - 5:00 م
                </p>
                <button class="btn btn--primary" onclick="this.closest('.modal').remove()">حسناً</button>
            </div>
        `);
        
        document.body.appendChild(modal);
        
        // Remove modal after 15 seconds
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 15000);
    }

    showDemoRequest() {
        const modal = this.createModal('طلب عرض تجريبي', `
            <div style="text-align: center; padding: 20px;">
                <p>سنكون سعداء لتقديم عرض تجريبي شخصي لك</p>
                <div style="margin: 20px 0; text-align: right;">
                    <div class="form-group">
                        <label class="form-label">الاسم:</label>
                        <input type="text" class="form-control" placeholder="أدخل اسمك الكامل">
                    </div>
                    <div class="form-group">
                        <label class="form-label">البريد الإلكتروني:</label>
                        <input type="email" class="form-control" placeholder="your@email.com">
                    </div>
                    <div class="form-group">
                        <label class="form-label">رقم الهاتف:</label>
                        <input type="tel" class="form-control" placeholder="+966 5X XXX XXXX">
                    </div>
                    <div class="form-group">
                        <label class="form-label">نوع المؤسسة:</label>
                        <select class="form-control">
                            <option value="">اختر نوع المؤسسة</option>
                            <option value="charity">جمعية خيرية</option>
                            <option value="mosque">مسجد</option>
                            <option value="school">مدرسة قرآنية</option>
                            <option value="center">مركز تحفيظ</option>
                        </select>
                    </div>
                </div>
                <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn btn--primary" onclick="alert('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.'); this.closest('.modal').remove();">إرسال الطلب</button>
                    <button class="btn btn--outline" onclick="this.closest('.modal').remove()">إلغاء</button>
                </div>
            </div>
        `);
        
        document.body.appendChild(modal);
    }

    createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            backdrop-filter: blur(5px);
        `;
        
        modal.innerHTML = `
            <div style="
                background: var(--color-surface);
                border-radius: var(--radius-lg);
                border: 1px solid var(--color-card-border);
                box-shadow: var(--shadow-lg);
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
            ">
                <div style="
                    background: var(--color-bg-1);
                    padding: 20px;
                    border-bottom: 1px solid var(--color-card-border-inner);
                    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
                ">
                    <h3 style="margin: 0; color: var(--color-text); text-align: center;">${title}</h3>
                </div>
                ${content}
            </div>
        `;
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        return modal;
    }

    handleResize() {
        // Recalculate positions or styles if needed on window resize
        this.animateSlideContent();
    }

    // Auto-play functionality (optional)
    startAutoPlay(interval = 10000) {
        this.autoPlayInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides - 1) {
                this.nextSlide();
            } else {
                // Loop back to first slide or stop
                // this.goToSlide(0); // Uncomment to loop
                this.stopAutoPlay();
            }
        }, interval);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    // Presentation mode (fullscreen)
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
}

// Enhanced features for better user experience
class PresentationEnhancements {
    constructor(app) {
        this.app = app;
        this.setupEnhancements();
    }

    setupEnhancements() {
        this.addKeyboardShortcuts();
        this.addLoadingAnimation();
        this.addScrollHints();
    }

    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // F key for fullscreen
            if (e.key === 'f' || e.key === 'F') {
                e.preventDefault();
                this.app.toggleFullscreen();
            }
            
            // P key to start/stop autoplay
            if (e.key === 'p' || e.key === 'P') {
                e.preventDefault();
                if (this.app.autoPlayInterval) {
                    this.app.stopAutoPlay();
                } else {
                    this.app.startAutoPlay();
                }
            }
            
            // Escape key to exit fullscreen or stop autoplay
            if (e.key === 'Escape') {
                this.app.stopAutoPlay();
            }
        });
    }

    addLoadingAnimation() {
        // Add loading animation for better perceived performance
        document.addEventListener('DOMContentLoaded', () => {
            const loader = document.createElement('div');
            loader.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: var(--color-background);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 3000;
                transition: opacity 0.5s ease;
            `;
            
            loader.innerHTML = `
                <div style="text-align: center; color: var(--color-text);">
                    <div style="
                        width: 50px;
                        height: 50px;
                        border: 3px solid var(--color-primary);
                        border-top-color: transparent;
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                        margin: 0 auto 20px;
                    "></div>
                    <p>جاري تحميل العرض التقديمي...</p>
                </div>
                <style>
                    @keyframes spin {
                        to { transform: rotate(360deg); }
                    }
                </style>
            `;
            
            document.body.appendChild(loader);
            
            // Remove loader after a short delay
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    if (loader.parentNode) {
                        loader.remove();
                    }
                }, 500);
            }, 1000);
        });
    }

    addScrollHints() {
        // Add subtle hints for navigation
        const hint = document.createElement('div');
        hint.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: rgba(0, 0, 0, 0.7);
            color: white;
            padding: 10px 15px;
            border-radius: var(--radius-base);
            font-size: var(--font-size-sm);
            opacity: 0.8;
            z-index: 1500;
            transition: opacity 0.3s ease;
            font-family: 'Cairo', var(--font-family-base);
        `;
        
        hint.innerHTML = `
            <div>استخدم:</div>
            <div>← → للتنقل</div>
            <div>F للشاشة الكاملة</div>
        `;
        
        document.body.appendChild(hint);
        
        // Hide hint after 5 seconds
        setTimeout(() => {
            hint.style.opacity = '0';
            setTimeout(() => {
                if (hint.parentNode) {
                    hint.remove();
                }
            }, 300);
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new PresentationApp();
    const enhancements = new PresentationEnhancements(app);
    
    // Add some interactivity to service tags and cards
    document.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('service-tag')) {
            e.target.style.transform = 'translateY(-2px) scale(1.05)';
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('service-tag')) {
            e.target.style.transform = 'translateY(0) scale(1)';
        }
    });
    
    // Add smooth transitions to cards
    const cards = document.querySelectorAll('.service-card, .stakeholder-card, .ai-category, .tech-feature');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    console.log('🚀 منصة غرب - العرض التقديمي جاهز!');
});