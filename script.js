document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       CUSTOM CURSOR
       ========================================= */
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    // Check if it's a touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add slight delay for follower
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });
        
        // Hover effects on links and buttons
        const hoverElements = document.querySelectorAll('a, button, .masonry-item, input, textarea, select');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
                cursorFollower.classList.add('hovered');
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
                cursorFollower.classList.remove('hovered');
            });
        });
    }

    /* =========================================
       STICKY NAVBAR
       ========================================= */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       MOBILE MENU
       ========================================= */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    /* =========================================
       SCROLL REVEAL ANIMATIONS
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Optional: animate only once
            }
        });
    };
    
    const revealOptions = {
        threshold: 0.15, // 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* =========================================
       FORM SUBMISSION TO GOOGLE SHEETS
       ========================================= */
    const bookingForm = document.getElementById('bookingForm');
    
    // ĐẶT LINK GOOGLE APPS SCRIPT WEB APP CỦA BẠN VÀO ĐÂY:
    const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwk-V2i9Ve7nyOMCagwyTpwec-mUeWxdhgYgO0VK3jg7ZF3p-U11sQQV7PY3bSGXD5pJw/exec';

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Đổi text thành đang xử lý
            btn.innerHTML = 'Đang Xử Lý... <i class="fa-solid fa-spinner fa-spin"></i>';
            btn.disabled = true;
            
            const formData = new FormData(bookingForm);
            
            // Chuyển FormData sang dạng x-www-form-urlencoded để Google dễ nhận diện
            const urlEncodedData = new URLSearchParams(formData).toString();
            
            // Sử dụng mode: 'no-cors' để tránh lỗi CORS từ Google
            fetch(GOOGLE_SHEET_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: urlEncodedData
            })
            .then(response => {
                // Với no-cors, response sẽ là opaque (không đọc được nội dung)
                // Nên chúng ta mặc định là thành công nếu không bị lỗi mạng
                btn.innerHTML = 'Đặt Bàn Thành Công! <i class="fa-solid fa-check-double"></i>';
                btn.classList.add('btn-outline');
                btn.classList.remove('btn-primary');
                
                bookingForm.reset();
            })
            .catch(error => {
                console.error('Error!', error.message);
                // Dù lỗi mạng vẫn báo cho người dùng
                btn.innerHTML = 'Có lỗi mạng, vui lòng thử lại! <i class="fa-solid fa-triangle-exclamation"></i>';
            })
            .finally(() => {
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-outline');
                    btn.classList.add('btn-primary');
                    btn.disabled = false;
                }, 3000);
            });
        });
    }
});
