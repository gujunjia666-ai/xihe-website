/* ============================================
   熹禾官网 - 交互脚本
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
            navbar.style.background = 'rgba(255,255,255,0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
            navbar.style.background = 'rgba(255,255,255,0.95)';
        }
        
        lastScroll = currentScroll;
    });

    // 移动端菜单
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // 关闭移动端菜单
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // 数字动画
    const animateNumbers = () => {
        const stats = document.querySelectorAll('.stat-number');
        
        stats.forEach(stat => {
            const target = stat.textContent;
            const isPercentage = target.includes('%');
            const isRange = target.includes('-');
            
            if (isRange) {
                // 对于范围值（如 15-25%），不做动画
                return;
            }
            
            const value = parseInt(target.replace(/[^0-9]/g, ''));
            let current = 0;
            const increment = value / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= value) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (isPercentage ? '%' : '');
                }
            }, 30);
        });
    };

    // 观察者 - 当元素进入视口时触发动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('hero-card')) {
                    animateNumbers();
                }
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.3 });

    // 观察需要动画的元素
    document.querySelectorAll('.pain-card, .solution-card, .advantage-item, .hero-card').forEach(el => {
        observer.observe(el);
    });

    // 表单提交处理（预留）
    const handleFormSubmit = (e) => {
        e.preventDefault();
        // 这里可以添加表单提交逻辑
        alert('感谢您的关注！我们会尽快与您联系。');
    };

    // CTA 按钮点击效果
    document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // 创建点击波纹效果
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    console.log('🎯 熹禾官网加载完成');
    console.log('🦊 熹禾小嘉为您服务');
});
