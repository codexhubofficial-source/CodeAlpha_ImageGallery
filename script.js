
const images = [
    {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
        title: "Into the Wild",
        category: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
        title: "Silent Waters",
        category: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
        title: "Forest Dreams",
        category: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1501785888041-af3ef2852b470?w=1000",
        title: "Mountain Escape",
        category: "Travel"
    },
    {
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1000",
        title: "Ocean Stories",
        category: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
        title: "Golden Morning",
        category: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000",
        title: "City Lights",
        category: "Architecture"
    },
    {
        src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000",
        title: "Modern Lines",
        category: "Architecture"
    },
    {
        src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1000",
        title: "Urban Geometry",
        category: "Architecture"
    },
    {
        src: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000",
        title: "Coastal Escape",
        category: "Travel"
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
        title: "Beyond Peaks",
        category: "Travel"
    },
    {
        src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1000",
        title: "Open Horizons",
        category: "Travel"
    },
    {
        src: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1000",
        title: "Wander Often",
        category: "Travel"
    },
    {
        src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1000",
        title: "Mountain Reflections",
        category: "Nature"
    },
    {
        src: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000",
        title: "After Dark",
        category: "Nature"
    }
];

const gallery = document.querySelector(".gallery");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeButton = document.querySelector(".close-btn");
const nextButton = document.querySelector(".next-btn");
const prevButton = document.querySelector(".prev-btn");

let currentImages = [...images];
let currentIndex = 0;

// DISPLAY GALLERY

function displayImages(imageList) {
    gallery.innerHTML = "";

    imageList.forEach((image, index) => {
        const card = document.createElement("div");
        card.className = "gallery-item";

        const img = document.createElement("img");
        img.src = image.src;
        img.alt = image.title;
        img.loading = "lazy";

        const overlay = document.createElement("div");
        overlay.className = "gallery-overlay";

        overlay.innerHTML = `
            <h3>${image.title}</h3>
            <span>${image.category.toUpperCase()}</span>
        `;

        card.appendChild(img);
        card.appendChild(overlay);

        card.addEventListener("click", () => {
            openLightbox(index);
        });

        gallery.appendChild(card);
    });
}

// FILTER IMAGES

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        currentImages = category === "All"
            ? [...images]
            : images.filter(image => image.category === category);

        displayImages(currentImages);
    });
});

// OPEN LIGHTBOX

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();

    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
}

// UPDATE LIGHTBOX

function updateLightbox() {
    const image = currentImages[currentIndex];

    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    lightboxCaption.textContent =
        `${image.title} — ${image.category}`;
}

// CLOSE LIGHTBOX

function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";
}

closeButton.addEventListener("click", closeLightbox);

// NEXT IMAGE

nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateLightbox();
});

// PREVIOUS IMAGE

prevButton.addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + currentImages.length) %
        currentImages.length;

    updateLightbox();
});

// KEYBOARD CONTROLS

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextButton.click();
    }

    if (event.key === "ArrowLeft") {
        prevButton.click();
    }
});

// CLOSE WHEN BACKGROUND IS CLICKED

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// INITIAL GALLERY

displayImages(images);
