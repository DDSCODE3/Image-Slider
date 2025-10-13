const images = document.querySelectorAll(".slider-item");
const pageDote = document.querySelectorAll(".page");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentImgIndex = 0;

function nextImg() {
  if (currentImgIndex >= images.length - 1) {
    currentImgIndex = -1;
  }

  currentImgIndex++;
  const activeImg = document.querySelector(".active");
  activeImg.classList.remove("active");
  const activepage = document.querySelector(".active");
  activepage.classList.remove("active");
  const shownImg = images[currentImgIndex];
  shownImg.classList.add("active");
  const activeDote = pageDote[currentImgIndex];
  activeDote.classList.add("active");
}

function prevtImg() {
  if (currentImgIndex < 1) {
    currentImgIndex = images.length;
  }
  currentImgIndex--;
  const activeImg = document.querySelector(".active");
  activeImg.classList.remove("active");
  const activepage = document.querySelector(".active");
  activepage.classList.remove("active");
  const shownImg = images[currentImgIndex];
  shownImg.classList.add("active");
  const activeDote = pageDote[currentImgIndex];
  activeDote.classList.add("active");
}

prevBtn.addEventListener("click", prevtImg);
nextBtn.addEventListener("click", nextImg);
