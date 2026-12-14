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




// Ruth gallery
const buttons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');

const lightbox = document.getElementById('lightbox');
const besar = document.getElementById('besar');

if (lightbox && besar) {

  // Filter kategori galeri
  buttons.forEach(btn => btn.onclick = () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    cards.forEach(card => {
      card.style.display =
        btn.dataset.filter === 'all' ||
        card.dataset.category === btn.dataset.filter
          ? ''
          : 'none';
    });
  });

  // Buka gambar di lightbox
  document.querySelectorAll('.card img').forEach(img => {
    img.onclick = () => {
      besar.src = img.src;
      lightbox.style.display = 'flex';
    };
  });

  // Tutup lightbox
  lightbox.onclick = () => {
    lightbox.style.display = 'none';
  };

}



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

/* FrameCraft - Service JavaScript */

document.addEventListener('DOMContentLoaded', () => {

  // 1. SERVICE CATEGORY FILTER
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('#serviceGrid .card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {

      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const category = button.dataset.filter;

      serviceCards.forEach(card => {
        const cardCategory = card.dataset.category;

        card.style.display =
          category === 'all' || category === cardCategory
            ? ''
            : 'none';
      });

    });
  });


  // 2. SERVICE PACKAGE DETAILS MODAL
  const modal = document.getElementById('serviceModal');
  const closeModal = document.getElementById('closeModal');
  const detailButtons = document.querySelectorAll('.detail-btn');

  if (modal) {

    detailButtons.forEach(button => {
      button.addEventListener('click', () => {

        const title = button.dataset.title;
        const category = button.dataset.category;
        const price = button.dataset.price;
        const image = button.dataset.img;
        const details = button.dataset.details;

        const modalImg = document.getElementById('modalImg');
        const modalCategory = document.getElementById('modalCategory');
        const modalTitle = document.getElementById('modalTitle');
        const modalPrice = document.getElementById('modalPrice');
        const modalDetails = document.getElementById('modalDetails');
        const bookingButton = document.getElementById('modalBookingBtn');

        if (modalImg) {
          modalImg.src = image;
          modalImg.alt = title;
        }

        if (modalCategory) modalCategory.textContent = category;
        if (modalTitle) modalTitle.textContent = title;
        if (modalPrice) modalPrice.textContent = price;
        if (modalDetails) modalDetails.textContent = details;

        if (bookingButton) {
          const message =
            `Halo FrameCraft, saya ingin booking paket ${title} (${price}).`;

          bookingButton.href =
            `https://wa.me/6285961102844?text=${encodeURIComponent(message)}`;
        }

        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');

      });
    });

    // Tutup modal
    const hideModal = () => {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (closeModal) {
      closeModal.addEventListener('click', hideModal);
    }

    // Tutup ketika klik di luar modal
    modal.addEventListener('click', event => {
      if (event.target === modal) {
        hideModal();
      }
    });

    // Tutup dengan tombol Escape
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && modal.classList.contains('show')) {
        hideModal();
      }
    });

  }

});

//Aqillah - contact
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
