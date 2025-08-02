document.addEventListener('DOMContentLoaded', function () {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mainNav = document.querySelector('.main-nav');

  // قائمة الجوال
  mobileMenuBtn.addEventListener('click', function () {
    mainNav.classList.toggle('show');
  });

  // تأثير الظل على الهيدر
  const header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // تأثير ظهور العناصر عند التمرير
  const animateElements = function () {
    const elements = document.querySelectorAll('.service-card, .team-member, .blog-card');
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      if (elementPosition < screenPosition) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };

  document.querySelectorAll('.service-card, .team-member, .blog-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
  });

  window.addEventListener('scroll', animateElements);
  window.addEventListener('load', animateElements);

  // زر العودة للأعلى
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  });

  // إدارة إرسال النماذج
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('شكراً لك! تم استلام معلوماتك بنجاح وسنتواصل معك قريباً.');
      this.reset();
    });
  });
});
