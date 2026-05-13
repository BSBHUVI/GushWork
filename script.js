const images = [
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop'
];

let current = 0;

const image = document.getElementById('mainImage');

document.querySelector('.left').addEventListener('click', () => {
  current = (current - 1 + images.length) % images.length;
  image.src = images[current];
  // Keep zoom preview in sync when image changes
  zoomPreview.style.backgroundImage = `url(${images[current]})`;
});

document.querySelector('.right').addEventListener('click', () => {
  current = (current + 1) % images.length;
  image.src = images[current];
  zoomPreview.style.backgroundImage = `url(${images[current]})`;
});

/* =============================================
   STICKY HEADER
   Appears when user scrolls past the hero section
   and hides again when scrolled back to the top.
============================================== */

const stickyHeader = document.getElementById('stickyHeader');
const heroSection  = document.querySelector('.hero-section');

window.addEventListener('scroll', () => {
  // Trigger point: bottom edge of the hero / first fold
  const triggerY = heroSection.offsetTop + heroSection.offsetHeight;

  if (window.scrollY > triggerY) {
    stickyHeader.classList.add('visible');
  } else {
    stickyHeader.classList.remove('visible');
  }
}, { passive: true });

/* =============================================
   POPUP OPEN / CLOSE
========================================= */

const popupOverlay = document.getElementById("popupOverlay");
const openPopupBtn = document.getElementById("openPopupBtn");
const closePopup = document.getElementById("closePopup");


// OPEN POPUP
openPopupBtn.addEventListener("click", () => {
  popupOverlay.classList.add("active");
});


// CLOSE BUTTON
closePopup.addEventListener("click", () => {
  popupOverlay.classList.remove("active");
});


// CLOSE WHEN CLICK OUTSIDE
popupOverlay.addEventListener("click", (e) => {
  if (e.target === popupOverlay) {
    popupOverlay.classList.remove("active");
  }
});

/* =========================================
   REQUEST QUOTE POPUP
========================================= */

const openCallbackBtn = document.getElementById("openCallbackBtn");
const callbackOverlay = document.getElementById("callbackOverlay");
const closeCallback   = document.getElementById("closeCallback");


// OPEN POPUP
openCallbackBtn.addEventListener("click", () => {
  callbackOverlay.classList.add("active");
});


// CLOSE BUTTON
closeCallback.addEventListener("click", () => {
  callbackOverlay.classList.remove("active");
});


// CLOSE OUTSIDE CLICK
callbackOverlay.addEventListener("click", (e) => {
  if (e.target === callbackOverlay) {
    callbackOverlay.classList.remove("active");
  }
});

/* =============================================
   FAQ ACCORDION
   Clicking a question toggles its answer open/closed.
   Only one answer is open at a time.
============================================== */

document.querySelectorAll('.faq-question').forEach((question) => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    const isActive = item.classList.contains('active');

    // Close all open items
    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('active');
      el.querySelector('.faq-question span').textContent = '⌄';
    });

    // Open the clicked one (if it wasn't already open)
    if (!isActive) {
      item.classList.add('active');
      question.querySelector('span').textContent = '⌃';
    }
  });
});

/* =============================================
   PROCESS TABS
   Clicking a tab highlights it — extend with
   content panels if tab content data is added.
============================================== */

document.querySelectorAll('.process-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.process-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

/* =============================================
   THUMBNAIL NAVIGATION
   Clicking a thumbnail updates the main image
   and marks that thumb as active.
============================================== */

document.querySelectorAll('.thumb').forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    // Cycle through available images; fall back to last if index exceeds array
    current = index % images.length;
    image.src = images[current];
    zoomPreview.style.backgroundImage = `url(${images[current]})`;

    // Update active thumb
    document.querySelectorAll('.thumb').forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

const imageCard  = document.querySelector('.image-card');
const zoomLens   = document.getElementById('zoomLens');
const zoomPreview = document.getElementById('zoomPreview');

const ZOOM_RATIO = 2.5; // magnification level

// Set initial background image for the preview
zoomPreview.style.backgroundImage = `url(${images[0]})`;

imageCard.addEventListener('mouseenter', () => {
  // Refresh the background in case the carousel image changed
  zoomPreview.style.backgroundImage = `url(${image.src})`;
  zoomLens.style.display    = 'block';
  zoomPreview.style.display = 'block';
});

imageCard.addEventListener('mouseleave', () => {
  zoomLens.style.display    = 'none';
  zoomPreview.style.display = 'none';
});

imageCard.addEventListener('mousemove', (e) => {
  const rect    = imageCard.getBoundingClientRect();
  const lensW   = zoomLens.offsetWidth;
  const lensH   = zoomLens.offsetHeight;
  const prevW   = zoomPreview.offsetWidth;
  const prevH   = zoomPreview.offsetHeight;

  // Cursor position relative to image card
  let x = e.clientX - rect.left  - lensW / 2;
  let y = e.clientY - rect.top   - lensH / 2;

  // Clamp lens within image boundaries
  x = Math.max(0, Math.min(x, rect.width  - lensW));
  y = Math.max(0, Math.min(y, rect.height - lensH));

  zoomLens.style.left = `${x}px`;
  zoomLens.style.top  = `${y}px`;

  // Background size = card size × zoom ratio
  const bgW = rect.width  * ZOOM_RATIO;
  const bgH = rect.height * ZOOM_RATIO;

  // Offset so the lens region is centred in the preview
  const bgX = -(x * ZOOM_RATIO) + (prevW / 2 - (lensW * ZOOM_RATIO) / 2);
  const bgY = -(y * ZOOM_RATIO) + (prevH / 2 - (lensH * ZOOM_RATIO) / 2);

  zoomPreview.style.backgroundSize     = `${bgW}px ${bgH}px`;
  zoomPreview.style.backgroundPosition = `${bgX}px ${bgY}px`;

  // Position preview to the right of the image card, vertically centred
  let previewLeft = rect.right + 16;
  let previewTop  = rect.top + rect.height / 2 - prevH / 2;

  // If not enough space on the right, shift to the left side
  if (previewLeft + prevW > window.innerWidth - 8) {
    previewLeft = rect.left - prevW - 16;
  }

  // Clamp vertically within viewport
  previewTop = Math.max(8, Math.min(previewTop, window.innerHeight - prevH - 8));

  zoomPreview.style.left = `${previewLeft}px`;
  zoomPreview.style.top  = `${previewTop}px`;
});