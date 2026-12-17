'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebarBtn && sidebar) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}

// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalDate = document.querySelector("[data-modal-date]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = function () {
  if (modalContainer && overlay) {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }
};

for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    const avatar = this.querySelector("[data-testimonials-avatar]");
    const title = this.querySelector("[data-testimonials-title]");
    const text = this.querySelector("[data-testimonials-text]");
    const dateVal = this.dataset.testimonialsDate || "";

    if (modalImg && avatar) {
      modalImg.src = avatar.src;
      modalImg.alt = avatar.alt;
    }
    if (modalTitle && title) modalTitle.innerHTML = title.innerHTML;
    if (modalDate) modalDate.textContent = dateVal;
    if (modalText && text) modalText.innerHTML = text.innerHTML;

    testimonialsModalFunc();
  });
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", testimonialsModalFunc);
if (overlay) overlay.addEventListener("click", testimonialsModalFunc);

// custom select & portfolio filter variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    if (selectedValue === "all" || selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
};

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    const selectedValue = this.textContent.trim().toLowerCase();
    if (selectValue) selectValue.textContent = this.textContent.trim();
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

let lastClickedBtn = filterBtn[0];
for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    const selectedValue = this.textContent.trim().toLowerCase();
    if (selectValue) selectValue.textContent = this.textContent.trim();
    filterFunc(selectedValue);

    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// contact form variables (declared before copy handler)
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");

// 1-click copy email & phone buttons
const copyButtons = document.querySelectorAll("[data-copy-text]");

const copyTextWithFallback = async function (text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // fall back to execCommand when clipboard API permission is restricted
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
};

for (let i = 0; i < copyButtons.length; i++) {
  copyButtons[i].addEventListener("click", async function () {
    const text = this.dataset.copyText || "";
    if (!text) return;
    try {
      await copyTextWithFallback(text);
      this.classList.add("copied");
      const icon = this.querySelector("ion-icon");
      const span = this.querySelector("span");
      const originalLabel = this.dataset.copyLabel || (span ? span.textContent : "");
      if (icon) icon.setAttribute("name", "checkmark-outline");
      if (span) span.textContent = "Copied!";
      if (formStatus && this.classList.contains("contact-copy-btn")) {
        formStatus.textContent = `Copied ${text} to clipboard.`;
        formStatus.hidden = false;
      }
      setTimeout(() => {
        this.classList.remove("copied");
        if (icon) icon.setAttribute("name", "copy-outline");
        if (span && originalLabel) span.textContent = originalLabel;
      }, 2000);
    } catch {
      // ignore clipboard errors
    }
  });
}

// contact form validation & mailto fallback
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (form && formBtn) {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    }
  });
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.querySelector('input[name="fullname"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:tufelq6.998@gmail.com?subject=${subject}&body=${body}`;

    if (formStatus) {
      formStatus.textContent = "Opening your email client to send to tufelq6.998@gmail.com (or use Copy Email above).";
      formStatus.hidden = false;
    }
  });
}

// page navigation with URL hash routing (#about, #resume, #portfolio, #certifications, #contact)
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

const activatePage = function (targetPage, updateHash) {
  let matched = false;
  for (let j = 0; j < pages.length; j++) {
    if (targetPage === pages[j].dataset.page) {
      pages[j].classList.add("active");
      navigationLinks[j].classList.add("active");
      matched = true;
    } else {
      pages[j].classList.remove("active");
      navigationLinks[j].classList.remove("active");
    }
  }
  if (matched) {
    if (updateHash && window.location.hash !== `#${targetPage}`) {
      history.pushState(null, "", `#${targetPage}`);
    }
    window.scrollTo(0, 0);
  }
};

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPage = this.textContent.trim().toLowerCase();
    activatePage(targetPage, true);
  });
}

const syncFromHash = function () {
  const hashPage = window.location.hash.replace(/^#/, "").trim().toLowerCase();
  if (hashPage) {
    activatePage(hashPage, false);
  } else {
    activatePage("about", false);
  }
};

window.addEventListener("hashchange", syncFromHash);
syncFromHash();
