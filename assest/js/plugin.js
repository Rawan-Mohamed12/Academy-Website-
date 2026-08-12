

document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelector('#navMenu').classList.remove('show');
    });
});

// Always start at the top on a fresh load instead of the browser
// restoring whatever scroll position you were at before refreshing.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
if (!window.location.hash) {
  window.scrollTo(0, 0);
} else {

  document.documentElement.style.scrollBehavior = "auto";
  window.addEventListener("load", function () {
    const target = document.querySelector(window.location.hash);
    if (target) {
      target.scrollIntoView();
    }
    document.documentElement.style.scrollBehavior = "";
  });
}

// EVENTS PAGE
const eventModal = document.getElementById("eventModal");

if (eventModal) {
  eventModal.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;

    document.getElementById("modalCategory").textContent = button.dataset.category;
    document.getElementById("eventModalTitle").textContent = button.dataset.title;
    document.getElementById("modalDescription").textContent = button.dataset.description;
    document.getElementById("modalSeats").textContent = button.dataset.seats;
  });
}

// COURSES PAGE
const buttons = document.querySelectorAll(".btn-category");
const courses = document.querySelectorAll(".course-item");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    courses.forEach(course => {
      if (filter === "all" || course.dataset.category === filter) {
        course.style.display = "block";
      } else {
        course.style.display = "none";
      }
    });
  });
});

// LOGIN PAGE
const loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();


    if (username === "") {
      alert("Please enter your username.");
      return;
    }

    if (username.length < 3) {
      alert("Username must be at least 3 characters.");
      return;
    }


    if (password === "") {
      alert("Please enter your password.");
      return;
    }


    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert("Password must contain uppercase, lowercase, number and be at least 8 characters.");
      return;
    }

    alert("Login Successful!");
  });

}

// REGISTER PAGE
const registerForm = document.getElementById("registerForm");

if (registerForm) {

  registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "") {
      alert("Please enter your username.");
      return;
    }

    if (username.length < 3) {
      alert("Username must be at least 3 characters.");
      return;
    }

    if (email === "") {
      alert("Please enter your email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    if (password === "") {
      alert("Please enter your password.");
      return;
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert("Password must contain uppercase, lowercase, number and be at least 8 characters.");
      return;
    }

    alert("Registration Successful!");

  });

}


// Counter animation: counts up when the counter section scrolls into view,
// then loops (pauses briefly at the final numbers before restarting).
const counters = document.querySelectorAll('.counter-number');
const duration = 2500;

function startCountOnce() {
  function step(startTime) {
    const now = performance.now();
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const current = Math.floor(eased * target);
      counter.innerText = current;
    });

    if (progress < 1) {
      requestAnimationFrame(() => step(startTime));
    } else {
      counters.forEach(counter => {
        counter.innerText = counter.getAttribute('data-target');
      });
    }
  }

  requestAnimationFrame(step);
}

const counterSection = document.querySelector('.counter-section');

if (counterSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCountOnce();
        observer.disconnect();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(counterSection);
} else {
  console.warn('counter-section not found');
}

// ScrollUpButton

const button = document.getElementById("backToTop");

window.onscroll = function () {

    if (window.scrollY >= 600) {
        button.style.display = "block";
    }
    else {
        button.style.display = "none";
    }

}

button.onclick = function () {

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    });

}
