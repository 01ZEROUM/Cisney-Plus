var swiperInicio = new Swiper(".inicio-slide", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

const swiperLancamentos = new Swiper(".lancamentos-container", {
  slidesPerView: 5.2,
  spaceBetween: 20,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  loop: true,
  breakpoints: {
    320: { slidesPerView: 1.2 },
    640: { slidesPerView: 2.2 },
    1024: { slidesPerView: 5.2 },
  },
});

const allBoxes = document.querySelectorAll(".box, .swiper-slide .box");
allBoxes.forEach((box) => {
  box.style.cursor = "pointer";
  box.addEventListener("click", () => {
    window.location.href = "./sinopse.html";
  });
  });
  const loginForm = document.getElementById("login-form");
  const emailInput = document.getElementById("email-input");
  const errorMessage = document.getElementById("error-message");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailValue = emailInput.value;

    if (isValidEmail(emailValue)) {
      console.log("E-mail válido. Redirecionando...");

      errorMessage.textContent = "";

      window.location.href = "index.html";
    } else {
      console.log("E-mail inválido.");

      errorMessage.textContent =
        "Por favor, insira um formato de e-mail válido.";
    }
  });

  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
