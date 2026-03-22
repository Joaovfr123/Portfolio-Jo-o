// ============================================================
//  PORTFÓLIO - JOÃO VICTOR
//  main.js — Interações e validações
// ============================================================

// ===== TEMA CLARO / ESCURO =====
// Recupera a preferência salva no localStorage (se existir)
const savedTheme = localStorage.getItem('theme') || 'light-theme';
document.body.classList.add(savedTheme);

const themeBtn = document.getElementById('themeToggle');

if (themeBtn) {
  themeBtn.addEventListener('click', function () {
    // Alterna entre os temas claro e escuro
    if (document.body.classList.contains('light-theme')) {
      document.body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark-theme');
    } else {
      document.body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light-theme');
    }
  });
}

// ===== MENU HAMBURGUER (mobile) =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', function () {
    // Adiciona ou remove a classe 'open' para mostrar/esconder o menu
    mainNav.classList.toggle('open');
  });

  // Fecha o menu ao clicar em qualquer link
  const navLinks = mainNav.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('open');
    });
  });
}

// ===== VALIDAÇÃO DO FORMULÁRIO DE CONTATO =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {

  contactForm.addEventListener('submit', function (event) {
    // Impede o comportamento padrão de recarregar a página
    event.preventDefault();

    // Coleta os valores dos campos
    const nome     = document.getElementById('nome');
    const email    = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');

    // Referências para os elementos de erro
    const erroNome     = document.getElementById('erroNome');
    const erroEmail    = document.getElementById('erroEmail');
    const erroMensagem = document.getElementById('erroMensagem');

    // Variável que rastreia se o formulário está válido
    let valido = true;

    // --- Valida nome (não pode estar vazio) ---
    if (nome.value.trim() === '') {
      nome.classList.add('invalid');
      erroNome.textContent = 'Por favor, informe seu nome.';
      valido = false;
    } else {
      nome.classList.remove('invalid');
      erroNome.textContent = '';
    }

    // --- Valida e-mail (formato básico usando RegEx) ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
      email.classList.add('invalid');
      erroEmail.textContent = 'Por favor, informe seu e-mail.';
      valido = false;
    } else if (!emailRegex.test(email.value.trim())) {
      email.classList.add('invalid');
      erroEmail.textContent = 'Digite um e-mail válido. Ex: usuario@dominio.com';
      valido = false;
    } else {
      email.classList.remove('invalid');
      erroEmail.textContent = '';
    }

    // --- Valida mensagem (não pode estar vazia) ---
    if (mensagem.value.trim() === '') {
      mensagem.classList.add('invalid');
      erroMensagem.textContent = 'Por favor, escreva uma mensagem.';
      valido = false;
    } else {
      mensagem.classList.remove('invalid');
      erroMensagem.textContent = '';
    }

    // --- Se tudo válido: limpa o formulário e exibe o modal de sucesso ---
    if (valido) {
      // Limpa todos os campos
      contactForm.reset();

      // Exibe o modal de confirmação (remove a classe 'hidden')
      const modal = document.getElementById('modalSucesso');
      if (modal) {
        modal.classList.remove('hidden');
      }
    }
  });

  // ===== FECHAR MODAL DE CONFIRMAÇÃO =====
  const fecharModal = document.getElementById('fecharModal');
  if (fecharModal) {
    fecharModal.addEventListener('click', function () {
      const modal = document.getElementById('modalSucesso');
      if (modal) {
        modal.classList.add('hidden');
      }
    });
  }

  // Fecha o modal também ao clicar no fundo escuro
  const modalOverlay = document.getElementById('modalSucesso');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      // Verifica se o clique foi diretamente no overlay (fundo), não no conteúdo
      if (e.target === modalOverlay) {
        modalOverlay.classList.add('hidden');
      }
    });
  }

}

// ===== ANIMAÇÃO SUTIL DAS BARRAS DE IDIOMA =====
// Usa IntersectionObserver para animar as barras quando aparecem na tela
const langBars = document.querySelectorAll('.lang-fill');

if (langBars.length > 0 && 'IntersectionObserver' in window) {
  // Primeiro zera a largura para poder animar depois
  langBars.forEach(function (bar) {
    bar.dataset.width = bar.style.width;
    bar.style.width = '0%';
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Restaura a largura original, disparando a transição CSS
        entry.target.style.width = entry.target.dataset.width;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  langBars.forEach(function (bar) {
    observer.observe(bar);
  });
}
