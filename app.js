const galleryImgs = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentImageIndex = 0;
let imageSources = Array.from(galleryImgs).map(img => img.src);

galleryImgs.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentImageIndex = index;
        updateLightboxImage(currentImageIndex);
        lightbox.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

function updateLightboxImage(index) {
    lightboxImg.src = imageSources[index];
}

prevBtn.addEventListener('click', () => {
    currentImageIndex--;
    if (currentImageIndex < 0) {
        currentImageIndex = imageSources.length - 1; // Loop to last image
    }
    updateLightboxImage(currentImageIndex);
});

nextBtn.addEventListener('click', () => {
    currentImageIndex++;
    if (currentImageIndex >= imageSources.length) {
        currentImageIndex = 0; // Loop to first image
    }
    updateLightboxImage(currentImageIndex);
});