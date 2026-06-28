document.addEventListener("DOMContentLoaded", () => {
  // 1. Accordion functionality
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      item.classList.toggle("active");
    });
  });

  // 2. Interactive Routine Tracker (Checklist with localStorage)
  const checkItems = document.querySelectorAll(".check-item");
  const progressPercent = document.getElementById("progress-percent");
  
  function updateProgress() {
    const total = checkItems.length;
    const completed = document.querySelectorAll(".check-item.completed").length;
    const percentage = Math.round((completed / total) * 100);
    if (progressPercent) {
      progressPercent.textContent = `${percentage}%`;
    }
  }

  checkItems.forEach(item => {
    const id = item.getAttribute("data-id");
    if (localStorage.getItem(`routine_${id}`) === "true") {
      item.classList.add("completed");
    }

    item.addEventListener("click", () => {
      item.classList.toggle("completed");
      const isDone = item.classList.contains("completed");
      localStorage.setItem(`routine_${id}`, isDone);
      updateProgress();
    });
  });

  updateProgress();

  // 3. Print PDF Functionality
  const printBtn = document.getElementById("print-pdf-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // 4. Smooth scroll & Active Nav Highlight
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".section");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach(item => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("active");
      }
    });
  });
});
