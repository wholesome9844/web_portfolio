const images = [
[
	"images/home page.png.png",
	"images/adsitewordpress.png",
	"images/lawfirnsite-services.png",
	"images/contact page.png.png"
],
[   "images/home page.png.png",
    "images/about page.png.png",
	"images/services page.png.png",
	"images/contact page.png.png",
],
[   "images/lawfirnsite-home.png",
    "images/lawfirnsite-aboutus.png",
	"images/lawfirnsite-services.png",
	"images/lawfirnsite-whyus.png",
	"images/lawfirnsite-review.png"
],
[
	"images/adsitewordpress.png",
	"images/adsitewordpress2.png"
]

];

const galleryElements = document.querySelectorAll(".project-card");

galleryElements.forEach((gallery, galleryIndex) => {
    let currentImage = 0;
	const image = gallery.querySelector(".gallery-image");
	const next = gallery.querySelector(".next");
	const prev = gallery.querySelector(".prev");
	const dots = gallery.querySelectorAll(".dot");

	function updateGallery() {
		image.classList.add("fade-out");

		setTimeout(() => {
			image.src = images[galleryIndex][currentImage];

		dots.forEach(dot => {
			dot.classList.remove("active");
		});
		if (dots[currentImage]) {
			dots[currentImage].classList.add("active");
		}

		image.classList.remove("fade-out");
	}, 300);
		
	}

	next.addEventListener("click", () => {
		currentImage++;
		if (currentImage >= images[galleryIndex].length) {
			currentImage = 0;
		}
		updateGallery();
		
	});

	prev.addEventListener("click", () => {
        currentImage--;
		if (currentImage < 0) {
			currentImage = images[galleryIndex].length - 1;
		}

		updateGallery();
	});

	if (galleryIndex === 0) {
		setInterval(() => {
			currentImage = (currentImage + 1) % images[galleryIndex].length;
			updateGallery();
		}, 4000);
	}        


	dots.forEach((dot, dotIndex) => {
		dot.addEventListener("click", () => {
			currentImage = dotIndex;
			updateGallery();
		});
	});
	
	updateGallery();
});

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
	navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
	link.addEventListener("click", () => {
		navLinks.classList.remove("active");
	});
});
