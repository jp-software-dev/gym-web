document.addEventListener('DOMContentLoaded', () => {

  const navbar = document.getElementById('navbar');
  const track = document.getElementById('track');
  // En la portada se vuelve sólida al terminar el recorrido; en las demás, al pasar la foto superior
  const solidNav = () => {
    const limit = track ? track.offsetHeight - window.innerHeight * 0.5 : 40;
    navbar.classList.toggle('is-solid', window.scrollY > limit);
  };
  window.addEventListener('scroll', solidNav, { passive: true });
  solidNav();

  document.querySelectorAll('main img').forEach((img) => {
    if (img.complete) return;
    img.classList.add('cargando');
    const show = () => img.classList.remove('cargando');
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', show, { once: true });
  });

  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  const setMenu = (open) => {
    navMenu.classList.toggle('is-open', open);
    burgerBtn.setAttribute('aria-expanded', String(open));
    burgerBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  burgerBtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('is-open')));
  navMenu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  window.addEventListener('scroll', () => setMenu(false), { passive: true });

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

  // Cualquier elemento con data-plan abre el formulario
  document.querySelectorAll('[data-plan]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      window.openWaModal(el.dataset.plan);
    });
  });

  const phoneInput = document.getElementById('waPhone');
  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/[^0-9]/g, '');
  });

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
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      waModal.classList.remove('is-open');
      waForm.reset();
    });
  }

});