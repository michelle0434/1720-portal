// Small screen navigation
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("#nav");

// Show or hide the nav when the hamburger is clicked
menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuButton.classList.toggle("open");

  const isOpen = menuButton.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu after I pick a link
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", false);
  });
});
