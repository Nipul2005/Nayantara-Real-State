import emailjs from "@emailjs/browser";

// hero carousel js
let totalImg = carousel?.children.length;
let idx = 0;

function heroCarousel() {
  carousel.style.transform = `translateX(-${idx * 100}%)`;
}

function heroNext() {
  idx = (idx + 1) % totalImg;
  heroCarousel();
}
function heroPrev() {
  idx = (idx - 1) % totalImg;
  heroCarousel();
}

setInterval(() => {
  heroNext();
}, 5000);
// hero carousel end here js

// email code

const btn = document.getElementById("btn");
const dialog = document.getElementById("dialog");

// emailjs publiuc key
(function () {
  // https://dashboard.emailjs.com/admin/account
  emailjs.init({
    publicKey: "0JXto0xokULVJrV8_",
  });
})();

const form = document.getElementById("form");
const errMessage = `<h2 class="text-3xl">Thanks for contacting us</h2><p class="text-lg text-red-300 text-center">However, we encountered an error sending your message.</p>`;

const serviceID = "service_f4cy3qs";
const templateId = "template_otawb2t";

form.addEventListener("submit", function (e) {
  btn.innerHTML = "Sending...";
  e.preventDefault();
  emailjs.sendForm(serviceID, templateId, this).then(
    () => {
      btn.innerHTML = "Submit";
      dialog.classList.remove("-top-100", "opacity-0");
      dialog.classList.add("top-0", "opacity-100");

      setTimeout(() => {
        dialog.classList.remove("top-0", "opacity-100");
        dialog.classList.add("-top-100", "opacity-0");
      }, 3000);

      this.reset();
    },
    (err) => {
      btn.innerHTML = "Submit";
      dialog.innerHTML = errMessage;
      dialog.classList.remove("-top-100", "opacity-0");
      dialog.classList.add("top-0", "opacity-100");

      setTimeout(() => {
        dialog.classList.remove("top-0", "opacity-100");
        dialog.classList.add("-top-100", "opacity-0");
      }, 4000);
    },
  );
});
