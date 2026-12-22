document.addEventListener('DOMContentLoaded', () => {

  const navbar = document.getElementById('navbar');
  const heroSection = document.getElementById('inicio');

  if (navbar && heroSection) {
    const navObserver = new IntersectionObserver((entries) => {
      navbar.classList.toggle('is-scrolled', !entries[0].isIntersecting);
    }, {
      threshold: 0.9
    });
    navObserver.observe(heroSection);
  }

  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');

  burgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    burgerBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  navMenu.addEventListener('click', (e) => {
    if (e.target.classList.contains('navbar__link')) {
      navMenu.classList.remove('is-open');
      burgerBtn.setAttribute('aria-expanded', 'false');
      burgerBtn.setAttribute('aria-label', 'Abrir menú');
    }
  });

  window.addEventListener('scroll', () => {
    if (navMenu.classList.contains('is-open')) {
      navMenu.classList.remove('is-open');
      burgerBtn.setAttribute('aria-expanded', 'false');
      burgerBtn.setAttribute('aria-label', 'Abrir menú');
    }
  });

  const statValues = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString('es-MX');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (statValues.length) {
    const statsObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statValues.forEach((el) => statsObserver.observe(el));
  }

  const revealTargets = document.querySelectorAll('[data-aos]');
  if (revealTargets.length) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  const galleryTrack = document.getElementById('galleryTrack');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');

  if (galleryTrack && galleryPrev && galleryNext) {
    let isScrolling = false; // Variable para evitar el spam de clics

    const scrollByCard = (direction) => {
      if (isScrolling) return; // Si ya se está moviendo, ignorar clics adicionales
      isScrolling = true;
      setTimeout(() => isScrolling = false, 500); // Liberar después de 500ms

      const card = galleryTrack.querySelector('.gallery__card');
      if (!card) return;
      
      const trackStyle = window.getComputedStyle(galleryTrack);
      const gap = parseFloat(trackStyle.gap) || 0;
      
      // Multiplicar por 0.8 asegura que pase el umbral para el "snap" 
      // pero elimina la inercia excesiva que causaba el salto doble.
      const scrollAmount = (card.getBoundingClientRect().width + gap) * 0.8;
      
      galleryTrack.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    };

    galleryPrev.addEventListener('click', () => scrollByCard(-1));
    galleryNext.addEventListener('click', () => scrollByCard(1));
  }

  const waModal = document.getElementById('waModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const waForm = document.getElementById('waForm');

  window.openWaModal = function(planName) {
    const planSelect = document.getElementById('waPlan');
    
    if (['Mensual', 'Semestral', 'Anual'].includes(planName)) {
      planSelect.value = planName;
    } else {
      planSelect.value = '';
    }

    waModal.classList.add('is-open');
  };

  closeModalBtn.addEventListener('click', () => {
    waModal.classList.remove('is-open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      waModal.classList.remove('is-open');
    }
  });

  window.addEventListener('click', (e) => {
    if (e.target === waModal) {
      waModal.classList.remove('is-open');
    }
  });

  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('waName').value.trim();
      const phone = document.getElementById('waPhone').value.trim();
      const email = document.getElementById('waEmail').value.trim();
      const plan = document.getElementById('waPlan').value.trim();
      const coach = document.getElementById('waCoach').value.trim();
      const message = document.getElementById('waMessage').value.trim();
      
      const targetPhone = "527298369274";
      
      let waMessage = `Hola, mi nombre es ${name}.\nTeléfono: ${phone}\nCorreo: ${email}\nMe interesa el plan: ${plan}.`;
      
      if (coach) {
        waMessage += `\nEntrenador de interés: ${coach}.`;
      }
      
      if (message) {
        waMessage += `\n\nMensaje adicional: ${message}`;
      }
      
      const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');
      waModal.classList.remove('is-open');
      waForm.reset();
    });
  }

});