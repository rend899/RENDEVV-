
/* =================================
   01. ELEMENT SELECTORS
================================= */

const firstScreen = document.getElementById("first-screen");
const secondScreen = document.getElementById("second-screen");

const enterButton = document.getElementById("enter-button");
const backButton = document.getElementById("back-button");

const photoViewer = document.getElementById("photo-viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerCaption = document.getElementById("viewer-caption");
const closeViewerButton = document.getElementById("close-viewer");

const photoButtons = document.querySelectorAll(".photo-button");

let isTransitioning = false;


/* =================================
   02. ENTER MEMORY
================================= */

enterButton.addEventListener("click", () => {

  if (isTransitioning) return;

  isTransitioning = true;

  // Animasi tombol ketika ditekan
  enterButton.style.transform = "scale(0.94)";

  setTimeout(() => {

    // Opening mulai menghilang
    firstScreen.style.transition =
      "opacity 0.8s ease, transform 0.8s ease";

    firstScreen.style.opacity = "0";
    firstScreen.style.transform = "translateY(-15px)";

    setTimeout(() => {

      // Sembunyikan halaman opening
      firstScreen.style.display = "none";

      // Tampilkan halaman memories
      secondScreen.hidden = false;
      secondScreen.style.display = "block";

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

      // Memulai halaman dengan kondisi transparan
      secondScreen.style.opacity = "0";
      secondScreen.style.transform = "translateY(20px)";

      requestAnimationFrame(() => {

        requestAnimationFrame(() => {

          secondScreen.style.transition =
            "opacity 1s ease, transform 1s cubic-bezier(0.22, 1, 0.36, 1)";

          secondScreen.style.opacity = "1";
          secondScreen.style.transform = "translateY(0)";

        });

      });

      // Aktifkan reveal animasi
      initializeReveal();

      isTransitioning = false;

    }, 800);

  }, 160);

});


/* =================================
   03. RETURN TO OPENING
================================= */

backButton.addEventListener("click", () => {

  if (isTransitioning) return;

  isTransitioning = true;

  secondScreen.style.transition =
    "opacity 0.7s ease, transform 0.7s ease";

  secondScreen.style.opacity = "0";
  secondScreen.style.transform = "translateY(15px)";

  setTimeout(() => {

    secondScreen.style.display = "none";
    secondScreen.hidden = true;

    firstScreen.style.display = "flex";
    firstScreen.style.opacity = "0";
    firstScreen.style.transform = "translateY(15px)";

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

    requestAnimationFrame(() => {

      firstScreen.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";

      firstScreen.style.opacity = "1";
      firstScreen.style.transform = "translateY(0)";

    });

    setTimeout(() => {
      isTransitioning = false;
    }, 800);

  }, 700);

});


/* =================================
   04. PHOTO VIEWER
================================= */

photoButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const image = button.querySelector("img");

    if (!image) return;

    const imageSource = image.getAttribute("src");
    const imageAlt = image.getAttribute("alt");

    const card = button.closest(".photo-card");
    const caption = card.querySelector(".photo-text");

    // Ambil gambar yang dipilih
    viewerImage.src = imageSource;
    viewerImage.alt = imageAlt;

    // Ambil caption gambar
    viewerCaption.textContent = caption
      ? caption.textContent
      : "";

    // Tampilkan viewer
    photoViewer.hidden = false;

    requestAnimationFrame(() => {
      photoViewer.classList.add("active");
    });

    // Kunci scroll saat foto terbuka
    document.body.style.overflow = "hidden";

  });

});


/* =================================
   05. CLOSE PHOTO VIEWER
================================= */

function closeViewer() {

  if (!photoViewer.classList.contains("active")) return;

  photoViewer.classList.remove("active");

  document.body.style.overflow = "";

  setTimeout(() => {

    photoViewer.hidden = true;
    viewerImage.src = "";

  }, 500);

}


// Tombol silang
closeViewerButton.addEventListener("click", closeViewer);


// Klik area luar gambar
photoViewer.addEventListener("click", (event) => {

  if (
    event.target === photoViewer ||
    event.target === closeViewerButton
  ) {
    closeViewer();
  }

});


/* =================================
   06. ESCAPE KEY
================================= */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    closeViewer();
  }

});


/* =================================
   07. SCROLL REVEAL
================================= */

function initializeReveal() {

  const revealElements = document.querySelectorAll(
    ".photo-card, .memory-intro, .memory-ending, .memory-footer"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  // Jika browser tidak mendukung IntersectionObserver
  if (!("IntersectionObserver" in window)) {

    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          currentObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

}


/* =================================
   08. TOUCH FEEDBACK
================================= */

photoButtons.forEach((button) => {

  button.addEventListener("touchstart", () => {

    button.style.transform = "scale(0.985)";

  }, { passive: true });

  button.addEventListener("touchend", () => {

    button.style.transform = "";

  }, { passive: true });

  button.addEventListener("touchcancel", () => {

    button.style.transform = "";

  }, { passive: true });

});


/* =================================
   09. PAGE INITIALIZATION
================================= */

// Pastikan halaman kedua tidak muncul saat pertama dibuka
secondScreen.hidden = true;
secondScreen.style.display = "none";

// Pastikan viewer tertutup
photoViewer.hidden = true;

// Opening tetap terlihat
firstScreen.style.display = "flex";

console.log("Memory website initialized.");
