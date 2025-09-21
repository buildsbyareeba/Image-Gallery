const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// Open Lightbox
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = item.src;
    currentIndex = index;
  });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Navigation
function showImage(index) {
  if (index >= galleryItems.length) currentIndex = 0;
  if (index < 0) currentIndex = galleryItems.length - 1;
  lightboxImg.src = galleryItems[currentIndex].src;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  showImage(currentIndex);
});

// Close on outside click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});
