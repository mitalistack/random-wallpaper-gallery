const topBtn =
    document.getElementById("topBtn");

const previewModal =
    document.getElementById("previewModal");

const previewImage =
    document.getElementById("previewImage");

const closePreview =
    document.getElementById("closePreview");

let currentCategory = "nature";

const gallery = document.getElementById("gallery");

let loading = false;

function loadWallpapers(count = 20) {

    if (loading) return;

    loading = true;

    for (let i = 0; i < count; i++) {

        const randomHeight =
            Math.floor(Math.random() * 300) + 300;

        const imageUrl =
            `https://picsum.photos/500/${randomHeight}?random=${Date.now() + i}`;

        const card = document.createElement("div");

        card.classList.add("card");

        const img = document.createElement("img");
        img.src = imageUrl;

        img.addEventListener("click", () => {

            previewModal.style.display = "flex";

            previewImage.src = img.src;

        });

        const downloadBtn = document.createElement("a");

        downloadBtn.className = "download-btn";
        downloadBtn.innerText = "Download";

        img.onload = () => {

            downloadBtn.href = img.currentSrc;

        };

        card.appendChild(img);
        card.appendChild(downloadBtn);

        gallery.appendChild(card);

    }

    loading = false;
}

loadWallpapers();

window.addEventListener("scroll", () => {

    if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 500
    ) {
        loadWallpapers(15);
    }
    if (window.scrollY > 600) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

});

const categoryButtons =
    document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory =
            button.textContent.toLowerCase();

        gallery.innerHTML = "";

        loadWallpapers();

    });

});

closePreview.addEventListener("click", () => {

    previewModal.style.display = "none";

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});