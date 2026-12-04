"use strict";

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu-principal");
const navLinks = [...document.querySelectorAll(".nav-actions a")];
const mobile = window.matchMedia("(max-width: 760px)");

if (toggle && menu) {
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  navLinks.forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mobile.matches && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  const syncMenu = () => { toggle.hidden = !mobile.matches; setMenu(false); };
  syncMenu();
  if (mobile.addEventListener) mobile.addEventListener("change", syncMenu);
  else mobile.addListener(syncMenu);
  document.documentElement.classList.add("js");
}

const filters = document.querySelector(".filters");
const cards = [...document.querySelectorAll("#project-grid [data-category]")];
const status = document.querySelector("#filter-status");
if (filters && cards.length) {
  const buttons = [...filters.querySelectorAll("button[data-filter]")];
  buttons.forEach(button => button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let count = 0;
    cards.forEach(card => {
      const show = category === "all" || card.dataset.category.split(" ").includes(category);
      card.hidden = !show;
      if (show) count++;
    });
    buttons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    if (status) status.textContent = count + (count === 1 ? " projeto exibido." : " projetos exibidos.");
  }));
  filters.hidden = false;
}

const form = document.querySelector("#form-contato");
const feedback = document.querySelector("#feedback-form");
if (form && feedback) {
  const fields = ["nome", "email", "mensagem"];
  const setError = (name, message) => {
    const input = form.elements.namedItem(name);
    const error = document.querySelector("#erro-" + name);
    if (error) error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
  };
  fields.forEach(name => form.elements.namedItem(name).addEventListener("input", () => setError(name, "")));
  form.noValidate = true;
  form.addEventListener("submit", event => {
    event.preventDefault();
    feedback.textContent = "";
    const data = new FormData(form);
    const values = Object.fromEntries(fields.map(name => [name, String(data.get(name) || "").trim()]));
    const errors = {};
    if (!values.nome) errors.nome = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Informe um e-mail válido.";
    if (!values.mensagem) errors.mensagem = "Escreva sua mensagem.";
    fields.forEach(name => setError(name, errors[name] || ""));
    if (Object.keys(errors).length) {
      feedback.textContent = "Confira os campos destacados.";
      form.elements.namedItem(fields.find(name => errors[name])).focus();
      return;
    }
    const subject = encodeURIComponent("Contato pelo portfólio — " + values.nome.replace(/[\r\n]/g, " "));
    const body = encodeURIComponent("Nome: " + values.nome + "\nE-mail: " + values.email + "\n\n" + values.mensagem);
    feedback.textContent = "Confira a mensagem no aplicativo de e-mail antes de enviar. Nenhuma mensagem foi enviada pelo site.";
    window.location.href = "mailto:jon.setup.comercial@gmail.com?subject=" + subject + "&body=" + body;
  });
  form.hidden = false;
}

const sections = [...document.querySelectorAll("main section[id]")];
function updateNavigation() {
  const offset = Math.min(160, window.innerHeight * .32);
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) active = section;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = sections[sections.length - 1];
  if (!active) return;
  navLinks.forEach(link => {
    const current = link.getAttribute("href") === "#" + active.id;
    link.classList.toggle("active", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
let pending = false;
function scheduleNavigation() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; updateNavigation(); });
}
window.addEventListener("scroll", scheduleNavigation, {passive:true});
window.addEventListener("resize", scheduleNavigation);
updateNavigation();
