// 스크롤 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// 스크롤 리빌 요소들 관찰
document.addEventListener('DOMContentLoaded', () => {
    const scrollRevealElements = document.querySelectorAll('.section-title, .content-card, .feature-card, .philosophy-card, .timeline-item, .future-card');
    
    scrollRevealElements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
});

// 네비게이션 스크롤 효과
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 마우스 커서 효과 (선택사항)
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// 카드 호버 효과 강화
const cards = document.querySelectorAll('.feature-card, .future-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 배경 오브 애니메이션 강화
const orbs = document.querySelectorAll('.gradient-orb');
orbs.forEach((orb, index) => {
    orb.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2)';
        this.style.opacity = '0.7';
    });
    
    orb.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.opacity = '0.5';
    });
});

// 패럴랙스 효과
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.gradient-orb');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translate(${scrolled * speed * 0.1}px, ${scrolled * speed * 0.1}px)`;
    });
});

// 활성 네비게이션 링크 하이라이트
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// 페이지 로드 애니메이션
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// 숫자 카운트 애니메이션 (미래 섹션)
const animateNumbers = () => {
    const numbers = document.querySelectorAll('.future-number');
    
    numbers.forEach(number => {
        const text = number.textContent;
        if (text === '∞') return;
        
        const target = parseInt(text);
        let current = 0;
        const increment = target / 30;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                number.textContent = String(target).padStart(2, '0');
                clearInterval(timer);
            } else {
                number.textContent = String(Math.floor(current)).padStart(2, '0');
            }
        }, 30);
    });
};

// 미래 섹션이 보일 때 숫자 애니메이션 실행
const futureSection = document.querySelector('.future-section');
if (futureSection) {
    const futureObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                futureObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    futureObserver.observe(futureSection);
}

// 글리치 효과 (선택사항)
const glitchEffect = () => {
    const titles = document.querySelectorAll('.section-title, .hero-title');
    
    titles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch 0.3s';
            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });
};

// CSS에 글리치 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes glitch {
        0%, 100% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
    }
    
    .nav-link.active {
        color: var(--secondary-purple);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// 초기화
glitchEffect();

// 우클릭 방지 및 팝업 메시지
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    showRightClickMessage();
    return false;
});

// 우클릭 팝업 메시지 표시 함수
function showRightClickMessage() {
    // 기존 팝업이 있으면 제거
    const existingPopup = document.querySelector('.right-click-popup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    // 팝업 요소 생성
    const popup = document.createElement('div');
    popup.className = 'right-click-popup';
    popup.innerHTML = `
        <div class="popup-content">
            <div class="popup-icon">⚠️</div>
            <div class="popup-message">마우스 오른쪽 버튼 사용은 안됩니다</div>
            <button class="popup-close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(popup);
    
    // 팝업 표시 애니메이션
    setTimeout(() => {
        popup.classList.add('show');
    }, 10);
    
    // 닫기 버튼 클릭 이벤트
    const closeBtn = popup.querySelector('.popup-close');
    closeBtn.addEventListener('click', () => {
        closePopup(popup);
    });
    
    // 3초 후 자동으로 닫기
    setTimeout(() => {
        if (popup.parentNode) {
            closePopup(popup);
        }
    }, 3000);
}

// 팝업 닫기 함수
function closePopup(popup) {
    popup.classList.remove('show');
    setTimeout(() => {
        if (popup.parentNode) {
            popup.remove();
        }
    }, 300);
}

