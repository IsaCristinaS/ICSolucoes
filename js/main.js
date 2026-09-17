document.addEventListener('DOMContentLoaded', function () {
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  var navLinks = document.querySelectorAll('.nav-link, .footer-sitemap a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mainNav && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', false);
      }
    });
  });

  var contactForm = document.getElementById('contact-form');
  var feedback = document.getElementById('form-feedback');

  if (contactForm && feedback) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var submitButton = contactForm.querySelector('button[type="submit"]');
      var originalLabel = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = 'Enviando...';
      feedback.textContent = '';
      feedback.className = 'form-feedback';

      fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(contactForm)
      })
        .then(function (response) { return response.json(); })
        .then(function (data) {
          if (data.success) {
            feedback.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
            feedback.classList.add('is-success');
            contactForm.reset();
          } else {
            feedback.textContent = 'Não foi possível enviar sua mensagem. Tente novamente ou use nossos outros canais de contato.';
            feedback.classList.add('is-error');
          }
        })
        .catch(function () {
          feedback.textContent = 'Erro de conexão. Verifique sua internet e tente novamente.';
          feedback.classList.add('is-error');
        })
        .finally(function () {
          submitButton.disabled = false;
          submitButton.textContent = originalLabel;
        });
    });
  }
});
