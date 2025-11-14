const navMenu = document.getElementById("nav-menu");
const hamburgur = document.getElementById("hamburgur");

hamburgur.addEventListener("click", () => {
  navMenu.classList.toggle("left-0");
  navMenu.classList.toggle("left-[-100%]");

  // Toggle between open/close icon
  hamburgur.classList.toggle("ri-menu-4-fill");
  hamburgur.classList.toggle("ri-close-line");
});
