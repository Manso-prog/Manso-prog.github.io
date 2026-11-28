'use strict';

// Based on the vCard template by codewithsadee (MIT licence), adapted for Manso's portfolio.

// ===== toggle helper =====
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };

// ===== sidebar: show / hide contacts on phones =====
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });

// ===== portfolio filter (phone dropdown + desktop buttons) =====
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

select.addEventListener("click", function () { elementToggleFunc(this); });

const filterFunc = function (selectedValue) {
  filterItems.forEach((item) => {
    const show = selectedValue === "all" || selectedValue === item.dataset.category;
    item.classList.toggle("active", show);
  });
};

selectItems.forEach((item) => {
  item.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
});

let lastClickedBtn = filterBtn[0];
filterBtn.forEach((btn) => {
  btn.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);
    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});

// ===== contact form: enable the button when valid, then open the email app =====
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

formInputs.forEach((input) => {
  input.addEventListener("input", function () {
    if (form.checkValidity()) formBtn.removeAttribute("disabled");
    else formBtn.setAttribute("disabled", "");
  });
});

const formStatus = document.querySelector("[data-form-status]");

// Sends the message to my Gmail through FormSubmit (free, no server needed)
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  formBtn.setAttribute("disabled", "");
  formStatus.className = "form-status";
  formStatus.textContent = "Sending…";
  try {
    const response = await fetch("https://formsubmit.co/ajax/mansomarah45@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: form.fullname.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim(),
        _subject: `Portfolio message from ${form.fullname.value.trim()}`,
        _template: "table",
        _captcha: "false"
      })
    });
    if (!response.ok) throw new Error(`FormSubmit error ${response.status}`);
    form.reset();
    formStatus.classList.add("ok");
    formStatus.textContent = "Thanks! Your message was sent. I'll reply by email.";
  } catch (error) {
    console.error(error);
    formBtn.removeAttribute("disabled");
    formStatus.classList.add("err");
    formStatus.textContent = "Sorry, it didn't send. Please email me at mansomarah45@gmail.com.";
  }
});

// ===== page navigation (About / Resume / Portfolio / Contact) =====
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link) => {
  link.addEventListener("click", function () {
    const target = this.innerText.toLowerCase();
    pages.forEach((page) => page.classList.toggle("active", page.dataset.page === target));
    navigationLinks.forEach((l) => l.classList.toggle("active", l === this));
    window.scrollTo(0, 0);
  });
});

// ===== GitHub profile via the API (assignment bonus) =====
async function loadGitHubProfile() {
  try {
    const response = await fetch("https://api.github.com/users/Manso-prog");
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const data = await response.json();

    if (data.name) document.getElementById("gh-name").textContent = data.name;
    // photo is local (assets/manso.jpg); API avatar not used
    document.getElementById("gh-repos").textContent = data.public_repos;
  } catch (error) {
    console.error("Could not load GitHub profile:", error);
    document.getElementById("gh-repos").textContent = "—";
  }
}
loadGitHubProfile();
