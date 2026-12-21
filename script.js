const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const imageDialog = document.querySelector(".image-dialog");
const dialogImage = imageDialog.querySelector("img");
const dialogClose = imageDialog.querySelector(".dialog-close");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open navigation" : "Close navigation";
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a") && window.matchMedia("(max-width: 720px)").matches) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Open navigation";
    navigation.classList.remove("is-open");
  }
});

document.querySelectorAll(".lightbox-trigger").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const image = link.querySelector("img");
    dialogImage.src = link.href;
    dialogImage.alt = image ? image.alt : "";
    imageDialog.showModal();
  });
});

dialogClose.addEventListener("click", () => imageDialog.close());

imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) {
    imageDialog.close();
  }
});

imageDialog.addEventListener("close", () => {
  dialogImage.removeAttribute("src");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
