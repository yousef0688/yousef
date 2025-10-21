// ===== عناصر DOM =====
const searchIcon = document.querySelector('.ri-search-line');
const userIcon = document.querySelector('.ri-user-line');
const settingsIcon = document.querySelector('.ri-settings-2-line');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearchBtn = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const userDropdown = document.getElementById('userDropdown');

const images = Array.from(document.querySelectorAll('.images img, .imge img'));
const imgModal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

const getStartedBtn = document.querySelector('.text button');

// ===== حالة للـ modal =====
let currentIndex = 0;

// ===== وظائف البحث =====
if (searchIcon) {
  searchIcon.addEventListener('click', () => {
    searchOverlay.classList.remove('hidden');
    setTimeout(() => searchInput.focus(), 100);
  });
}
if (closeSearchBtn) {
  closeSearchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('hidden');
    searchInput.value = '';
  });
}
// اغلاق overlay عند الضغط خارج الصندوق
searchOverlay?.addEventListener('click', (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.add('hidden');
    searchInput.value = '';
  }
});

// ===== user dropdown =====
if (userIcon) {
  userIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.classList.toggle('hidden');
  });
}
// اغلاق الدروبوون عند النقر في اي مكان
document.addEventListener('click', (e) => {
  if (!userDropdown.classList.contains('hidden')) {
    // اذا النقر خارج الدروبوون والايقونات
    if (!e.target.closest('.dropdown') && !e.target.closest('.ri-user-line')) {
      userDropdown.classList.add('hidden');
    }
  }
});

// ===== dark mode via settings icon =====
if (settingsIcon) {
  settingsIcon.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');
    // ممكن تحفظ التفضيل في localStorage
    const isDark = document.documentElement.classList.contains('dark-mode');
    localStorage.setItem('siteDarkMode', isDark ? '1' : '0');
  });

  // load saved mode
  const saved = localStorage.getItem('siteDarkMode');
  if (saved === '1') document.documentElement.classList.add('dark-mode');
}

// ===== images lightbox =====
function openModal(index) {
  currentIndex = index;
  const img = images[currentIndex];
  modalImg.src = img.src;
  modalImg.alt = img.alt || 'Product image';
  imgModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden'; // منع السك롤 الخلفي
}
function closeModal() {
  imgModal.classList.add('hidden');
  document.body.style.overflow = '';
}
function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  modalImg.src = images[currentIndex].src;
}
function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  modalImg.src = images[currentIndex].src;
}

images.forEach((img, idx) => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => openModal(idx));
});

modalClose.addEventListener('click', closeModal);
modalNext.addEventListener('click', showNext);
modalPrev.addEventListener('click', showPrev);

// اغلاق بالضغط على الخلفية
imgModal.addEventListener('click', (e) => {
  if (e.target === imgModal) closeModal();
});
// اغلاق بالـ Escape
document.addEventListener('keydown', (e) => {
  if (!imgModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  }
});

// ===== Get Started smooth scroll to images =====
if (getStartedBtn) {
  getStartedBtn.addEventListener('click', () => {
    const target = document.querySelector('.images') || document.querySelector('.imge');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // تلميح بصري قصير
      target.style.transition = 'background-color 0.6s';
      const prev = target.style.backgroundColor;
      target.style.backgroundColor = 'rgba(255,6,6,0.06)';
      setTimeout(() => target.style.backgroundColor = prev, 700);
    }
  });
}

// ===== تحسين: إضافة aria attributes ونتيجة بحث بسيطة =====
searchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return;
    // بحث بسيط: تحقق من alt أو اسم الصور (يمكنك توسيع المنطق لاحقًا)
    const results = images.filter(img => (img.alt || img.src).toLowerCase().includes(q));
    if (results.length) {
      // افتح أول نتيجة
      const idx = images.indexOf(results[0]);
      openModal(idx);
      searchOverlay.classList.add('hidden');
    } else {
      alert('No results found for: ' + q);
    }
  }
});
