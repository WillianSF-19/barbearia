(function () {
  var body = document.body || document.documentElement;
  var raw = body ? body.getAttribute("data-whatsapp") || "" : "";
  var phoneMatch = raw.match(/\d+/g);
  var phone = phoneMatch ? phoneMatch.join("") : "";

  var now = new Date();
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(now.getFullYear());
  }

  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  function setMenuState(isOpen) {
    if (!nav || !navToggle || !navMenu) {
      return;
    }
    if (isOpen) {
      nav.classList.add("open");
    } else {
      nav.classList.remove("open");
    }
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    navMenu.setAttribute("aria-hidden", isOpen ? "false" : "true");
  }

  if (nav && navToggle && navMenu) {
    setMenuState(false);

    navToggle.addEventListener("click", function () {
      var isOpen = !nav.classList.contains("open");
      setMenuState(isOpen);
    });

    navMenu.addEventListener("click", function (event) {
      var target = event.target || event.srcElement;
      if (target && target.tagName === "A") {
        setMenuState(false);
      }
    });
  }

  function getValue(form, selector) {
    var el = form.querySelector(selector);
    if (el && typeof el.value === "string") {
      return el.value.trim();
    }
    return "";
  }

  function formatDateISOToBR(iso) {
    if (!iso || iso.indexOf("-") === -1) {
      return iso || "";
    }
    var parts = iso.split("-");
    if (parts.length !== 3) {
      return iso;
    }
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  function buildMessageFromForm(form) {
    var nome = getValue(form, "#nome");
    var servico = getValue(form, "#servico");
    var data = getValue(form, "#data");
    var hora = getValue(form, "#hora");
    var msg = getValue(form, "#mensagem");
    var dataBR = formatDateISOToBR(data);

    var lines = ["Olá! Quero agendar um horário."];

    if (nome) {
      lines.push("• Nome: " + nome);
    }
    if (servico) {
      lines.push("• Serviço: " + servico);
    }
    if (dataBR || hora) {
      var agenda = [];
      if (dataBR) {
        agenda.push(dataBR);
      }
      if (hora) {
        agenda.push(hora);
      }
      lines.push("• Quando: " + agenda.join(" às "));
    }
    if (msg) {
      lines.push("• Observação: " + msg);
    }

    lines.push("", "Enviado pelo site.");
    return lines.join("\n");
  }

  function openWhatsAppWith(message) {
    if (!phone) {
      alert("Número do WhatsApp não configurado. Edite o atributo data-whatsapp no <body>.");
      return;
    }
    var text = message || "Olá! Vim pelo site.";
    var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
    window.open(url, "_blank");
  }

  var ctas = document.querySelectorAll(".js-wa-cta");
  for (var i = 0; i < ctas.length; i += 1) {
    ctas[i].addEventListener("click", function (event) {
      event.preventDefault();
      var msg = this.getAttribute("data-message") || "Olá! Vim pelo site.";
      openWhatsAppWith(msg);
    });
  }

  var form = document.getElementById("whatsapp-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var message = buildMessageFromForm(form);
      openWhatsAppWith(message);
    });
  }
})();
