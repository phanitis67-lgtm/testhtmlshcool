document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle (เปิด-ปิดเมนูบนมือถือ)
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 2. Smooth Scroll สำหรับลิงก์ภายใน
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navMenu.classList.remove('active'); // ปิดเมนูเมื่อคลิกแล้ว
            
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 3. Scroll Reveal Animation (เอฟเฟคค่อยๆ โผล่เมื่อเลื่อนลงมา)
    const observerOptions = {
        threshold: 0.2 // ให้เห็น element 20% ก่อนถึงจะเริ่มแสดงผล
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    // เลือกทุก element ที่มี class 'hidden' ให้เข้าสู่กระบวนการ observe
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});