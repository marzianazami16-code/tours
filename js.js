window.addEventListener("load", function () {
  const loader = document.getElementById("page-loader");
  loader.style.opacity = "0";
  loader.style.visibility = "hidden";
});



// const items = document.querySelectorAll(".timeline-item");

// const observer = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add("show");
//     }
//   });
// });

// items.forEach(item => observer.observe(item));
