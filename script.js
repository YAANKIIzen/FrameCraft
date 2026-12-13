//Ilhasbi - Home
function toggleMenu() {
  let nav = document.getElementById('mainNav');
  let button = document.getElementById('menuButton');
  nav.classList.toggle('open');
  button.setAttribute('aria-expanded', nav.classList.contains('open'));
}

function closeMenu() {
  document.getElementById('mainNav').classList.remove('open');
  document.getElementById('menuButton').setAttribute('aria-expanded', 'false');
}



//Ruth gallery
const buttons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');

// Saat tombol diklik:
buttons.forEach(btn => btn.onclick = () => {
  // 1. pindahkan tanda aktif (warna merah) ke tombol yang diklik
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // 2. tampilkan kartu yang kategorinya cocok, sembunyikan sisanya
  cards.forEach(c => c.style.display =
    btn.dataset.filter == 'all' || c.dataset.category == btn.dataset.filter ? '' : 'none');
});
// Saat gambar diklik: salin gambarnya ke lightbox, lalu tampilkan
const lightbox = document.getElementById('lightbox');
const besar = document.getElementById('besar');

document.querySelectorAll('.card img').forEach(img => img.onclick = () => {
  besar.src = img.src;
  lightbox.style.display = 'flex';
});

// Saat lightbox diklik: sembunyikan lagi
lightbox.onclick = () => lightbox.style.display = 'none';




//Chelsea - About
// Tampilkan pesan sambutan di console
window.onload = function () {
    console.log("Welcome to FrameCraft About Us Page!");
};

// Tandai menu yang diklik sebagai menu aktif
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});



//Jonathan - service
document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Menu Mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // 2. Filter Kategori Layanan
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('#serviceGrid .card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      serviceCards.forEach((card) => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3. Modal Detail Paket
  const modal = document.getElementById('serviceModal');
  const closeModal = document.getElementById('closeModal');
  const detailButtons = document.querySelectorAll('.detail-btn');

  if (modal) {
    detailButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-title');
        const category = btn.getAttribute('data-category');
        const price = btn.getAttribute('data-price');
        const img = btn.getAttribute('data-img');
        const details = btn.getAttribute('data-details');

        document.getElementById('modalImg').src = img;
        document.getElementById('modalCategory').textContent = category;
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalPrice').textContent = price;
        document.getElementById('modalDetails').textContent = details;
        document.getElementById('modalBookingBtn').href =
          `https://wa.me/6285961102844?text=${encodeURIComponent(`Halo FrameCraft, saya ingin booking paket ${title} (${price}).`)}`;

        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    const hideModal = () => {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (closeModal) closeModal.addEventListener('click', hideModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) hideModal();
    });
  }
});



//Ruto - contact
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

menuButton.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", open);
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});
