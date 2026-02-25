// ===========================
// Hero Slider - Vanilla JS
// ===========================

const initSlider = (slidesData, basePath = "") => {
  const wrapper = document.getElementById("sliderWrapper");
  if (!wrapper) return;

  const track = wrapper.querySelector(".slider-track");
  const dotsContainer = wrapper.querySelector(".slider-dots");
  const prevBtn = wrapper.querySelector(".slider-btn-prev");
  const nextBtn = wrapper.querySelector(".slider-btn-next");

  let currentIndex = 0;
  let autoPlayTimer = null;

  // Build slides
  const buildSlides = () => {
    track.innerHTML = slidesData
      .map(
        (slide) => `
        <div class="slider-slide">
          <img src="${basePath}${slide.image}" alt="${slide.title}" loading="lazy">
          <div class="slider-overlay"></div>
          <div class="slider-content">
            <h1>${slide.title}</h1>
            <p>${slide.subtitle}</p>
            <a href="${basePath}${slide.btnLink}" class="btn-primary-custom">${slide.btnText}</a>
          </div>
        </div>
      `
      )
      .join("");

    // Build dots
    dotsContainer.innerHTML = slidesData
      .map(
        (_, i) =>
          `<div class="slider-dot ${i === 0 ? "active" : ""}" data-index="${i}"></div>`
      )
      .join("");
  };

  // Go to specific slide
  const goToSlide = (index) => {
    if (index < 0) index = slidesData.length - 1;
    if (index >= slidesData.length) index = 0;
    currentIndex = index;

    // RTL: we built slides in LTR inside the track, so translate normally
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update dots
    const dots = dotsContainer.querySelectorAll(".slider-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  };

  // Next / Prev
  const nextSlide = () => goToSlide(currentIndex + 1);
  const prevSlide = () => goToSlide(currentIndex - 1);

  // Auto play
  const startAutoPlay = () => {
    autoPlayTimer = setInterval(nextSlide, 5000);
  };

  const stopAutoPlay = () => {
    clearInterval(autoPlayTimer);
  };

  // Events
  if (prevBtn) prevBtn.addEventListener("click", () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });

  dotsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("slider-dot")) {
      stopAutoPlay();
      goToSlide(parseInt(e.target.dataset.index));
      startAutoPlay();
    }
  });

  // Touch / swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  wrapper.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoPlay();
  }, { passive: true });

  wrapper.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    // RTL: swipe directions are inverted
    if (Math.abs(diff) > 50) {
      if (diff < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    startAutoPlay();
  }, { passive: true });

  // Initialize
  buildSlides();
  startAutoPlay();
};

export { initSlider };
