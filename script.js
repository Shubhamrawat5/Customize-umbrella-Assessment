const umbrellaImg = document.getElementById("umbrellaImg");
const umbrellaLoader = document.getElementById("umbrellaLoader");

const uploadBtn = document.getElementById("uploadBtn");
const uploadIcon = document.getElementById("uploadIcon");
const uploadLoader = document.getElementById("uploadLoader");

const logoInput = document.getElementById("logoInput");
const logoPreview = document.getElementById("logoPreview");

const swatches = document.querySelectorAll(".swatch");

// ---------- COLOR CHANGE WITH LOADER ----------
swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    const newImage = swatch.dataset.img;

    // Hide logo inside umbrella when color changes
    logoPreview.style.display = "none";

    // Show umbrella loader
    umbrellaLoader.style.display = "block";
    umbrellaImg.style.display = "none";

    // Disable upload button + show loader inside
    uploadBtn.classList.add("disabled");
    uploadIcon.style.display = "none"; // instead of display: none;
    uploadLoader.style.display = "block";

    // Simulate loading
    setTimeout(() => {
      umbrellaImg.src = `assets/${newImage}`;

      // show logo inside umbrella when color changes
      logoPreview.style.display = "block";

      // Restore umbrella
      umbrellaLoader.style.display = "none";
      umbrellaImg.style.display = "block";

      // Restore upload button
      uploadLoader.style.display = "none";
      uploadIcon.style.display = "block"; // prevent layout shift
      uploadBtn.classList.remove("disabled");
    }, 1200);
  });
});

// ---------- LOGO UPLOAD ----------
logoInput.addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    logoPreview.src = e.target.result;
    logoPreview.style.display = "block";
  };
  reader.readAsDataURL(file);
});
