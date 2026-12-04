const filterBtns = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".gallery-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    items.forEach((item) => {
      item.classList.toggle("hide", filter !== "all" && item.dataset.category !== filter);
    });
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCap = document.getElementById("lightbox-caption");
let idx = 0;

const visibleItems = () => Array.from(items).filter((i) => !i.classList.contains("hide"));

function showPhoto(i) {
  const list = visibleItems();
  idx = (i + list.length) % list.length;
  lbImg.src = list[idx].querySelector("img").src;
  lbCap.textContent = list[idx].querySelector(".title").textContent;
  lightbox.style.display = "flex";
}

items.forEach((item) => item.addEventListener("click", () => showPhoto(visibleItems().indexOf(item))));
document.querySelector(".lightbox-prev").onclick = () => showPhoto(idx - 1);
document.querySelector(".lightbox-next").onclick = () => showPhoto(idx + 1);
document.querySelector(".lightbox-close").onclick = () => (lightbox.style.display = "none");

document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "Escape") lightbox.style.display = "none";
    if (e.key === "ArrowLeft") showPhoto(idx - 1);
    if (e.key === "ArrowRight") showPhoto(idx + 1);
  }
});

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-status").textContent = "Thank you — your inquiry has been sent to Cynthia.";
  e.target.reset();
});
