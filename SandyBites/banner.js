const bannerImages = [
    "images/banner1.jpg",
    "images/banner2.jpg",
    "images/banner3.jpg",
    "images/banner4.jpg"
];

let currentImage = 0;

function changeBanner() {
    const banner = document.getElementById("bannerImage");
    currentImage = (currentImage + 1) % bannerImages.length;
    banner.src = bannerImages[currentImage];
    banner.alt = `Banner ${currentImage + 1}`;
}

setInterval(changeBanner, 3000);