(function () {
  "use strict";

  // Configuração
  const root = document.documentElement;
  const body = document.body;
  const desktopMedia = window.matchMedia("(min-width: 768px)");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const whatsappConfigLink = document.querySelector(".js-whatsapp-link");
  const whatsappStatus = document.getElementById("whatsappStatus");
  const form = document.getElementById("whatsappForm");
  const formFields = document.getElementById("whatsappFormFields");
  const formStatus = document.getElementById("formStatus");
  const dateInput = document.getElementById("data");
  const yearElement = document.getElementById("year");

  // Disponibilidade do JavaScript
  function enableJavaScriptEnhancements() {
    root.classList.add("js");

    if (formFields) {
      formFields.disabled = false;
    }
  }

  // Menu
  function isDesktop() {
    return desktopMedia.matches;
  }

  function isMenuOpen() {
    return Boolean(nav && nav.classList.contains("open"));
  }

  function getMenuFocusableElements() {
    if (!navToggle || !navMenu) {
      return [];
    }

    return [navToggle, ...navMenu.querySelectorAll("a[href], button:not([disabled])")];
  }

  function setMenuState(isOpen, options) {
    if (!nav || !navToggle || !navMenu) {
      return;
    }

    const settings = options || {};
    const shouldOpen = !isDesktop() && isOpen;

    nav.classList.toggle("open", shouldOpen);
    body.classList.toggle("menu-open", shouldOpen);
    navToggle.setAttribute("aria-expanded", String(shouldOpen));
    navToggle.setAttribute("aria-label", shouldOpen ? "Fechar menu" : "Abrir menu");
    navMenu.inert = !isDesktop() && !shouldOpen;

    if (shouldOpen && settings.focusFirst) {
      const firstLink = navMenu.querySelector("a[href]");
      if (firstLink) {
        firstLink.focus();
      }
    }

    if (!shouldOpen && settings.restoreFocus) {
      navToggle.focus();
    }
  }

  function synchronizeMenuWithViewport() {
    setMenuState(false);
  }

  function handleMenuKeydown(event) {
    if (isDesktop() || !isMenuOpen()) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setMenuState(false, { restoreFocus: true });
      return;
    }

    if (event.key !== "Tab") {
      return;
    }

    const focusableElements = getMenuFocusableElements();
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) {
      return;
    }

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    } else if (!nav.contains(document.activeElement)) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function initializeMenu() {
    if (!nav || !navToggle || !navMenu) {
      return;
    }

    synchronizeMenuWithViewport();

    navToggle.addEventListener("click", function () {
      setMenuState(!isMenuOpen(), { focusFirst: !isMenuOpen() });
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a[href]")) {
        setMenuState(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (isMenuOpen() && !nav.contains(event.target)) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", handleMenuKeydown);
    desktopMedia.addEventListener("change", synchronizeMenuWithViewport);
  }

  // WhatsApp e serviços
  function getWhatsAppBaseUrl() {
    if (!whatsappConfigLink) {
      return "";
    }

    try {
      const configuredUrl = new URL(whatsappConfigLink.href);
      return configuredUrl.origin + configuredUrl.pathname;
    } catch (error) {
      return "";
    }
  }

  function buildWhatsAppUrl(message) {
    const baseUrl = getWhatsAppBaseUrl();
    return baseUrl ? baseUrl + "?text=" + encodeURIComponent(message) : "";
  }

  function updateStatus(element, message) {
    if (element) {
      element.textContent = message;
    }
  }

  function openWhatsApp(message, statusElement) {
    const url = buildWhatsAppUrl(message);

    if (!url) {
      updateStatus(statusElement, "O WhatsApp demonstrativo não está configurado.");
      return false;
    }

    const popup = window.open("", "_blank");

    if (!popup) {
      updateStatus(
        statusElement,
        "A nova aba foi bloqueada. Permita pop-ups para abrir o WhatsApp demonstrativo."
      );
      return false;
    }

    popup.opener = null;
    popup.location.href = url;
    updateStatus(statusElement, "WhatsApp demonstrativo aberto em uma nova aba. A mensagem não foi enviada.");
    return true;
  }

  function initializeWhatsAppButtons() {
    const buttons = document.querySelectorAll(".js-wa-button");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const message = button.dataset.message || "Olá! Vim pelo site demonstrativo.";
        openWhatsApp(message, whatsappStatus);
      });
    });
  }

  // Formulário, data e horário
  function getFormValue(selector) {
    if (!form) {
      return "";
    }

    const field = form.querySelector(selector);
    return field && typeof field.value === "string" ? field.value.trim() : "";
  }

  function formatDateToBrazilian(isoDate) {
    const parts = isoDate.split("-");
    return parts.length === 3 ? parts[2] + "/" + parts[1] + "/" + parts[0] : isoDate;
  }

  function getLocalDateISO() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function validateDate() {
    if (!dateInput) {
      return true;
    }

    const selectedDate = dateInput.value;
    const minimumDate = dateInput.min;
    const isPastDate = Boolean(selectedDate && minimumDate && selectedDate < minimumDate);
    const validationMessage = isPastDate ? "Escolha a data de hoje ou uma data futura." : "";

    dateInput.setCustomValidity(validationMessage);

    if (validationMessage) {
      updateStatus(formStatus, validationMessage);
    }

    return !isPastDate;
  }

  function buildFormMessage() {
    const name = getFormValue("#nome");
    const service = getFormValue("#servico");
    const date = getFormValue("#data");
    const time = getFormValue("#hora");
    const note = getFormValue("#mensagem");
    const lines = ["Olá! Quero agendar um horário."];

    lines.push("• Nome: " + name);
    lines.push("• Serviço: " + service);
    lines.push("• Quando: " + formatDateToBrazilian(date) + " às " + time);

    if (note) {
      lines.push("• Observação: " + note);
    }

    lines.push("", "Enviado pelo site demonstrativo.");
    return lines.join("\n");
  }

  function initializeForm() {
    if (!form || !formFields || !dateInput) {
      return;
    }

    dateInput.min = getLocalDateISO();
    dateInput.addEventListener("input", function () {
      if (validateDate() && formStatus) {
        formStatus.textContent = "";
      }
    });

    form.addEventListener(
      "invalid",
      function () {
        updateStatus(formStatus, "Revise os campos obrigatórios antes de continuar.");
      },
      true
    );

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateDate() || !form.checkValidity()) {
        form.reportValidity();
        return;
      }

      openWhatsApp(buildFormMessage(), formStatus);
    });
  }

  // Rodapé
  function updateCurrentYear() {
    if (yearElement) {
      yearElement.textContent = String(new Date().getFullYear());
    }
  }

  // Inicialização
  function initialize() {
    enableJavaScriptEnhancements();
    initializeMenu();
    initializeWhatsAppButtons();
    initializeForm();
    updateCurrentYear();
  }

  initialize();
})();
