  const openBtn = document.getElementById('openMenuBtn');
  const closeBtn = document.getElementById('closeMenuBtn');
  const catalog = document.getElementById('catalog');

  openBtn.addEventListener('click', function (e) {
    e.preventDefault();
    catalog.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  closeBtn.addEventListener('click', function () {
    catalog.classList.remove('active');
    document.body.style.overflow = '';
  });

const form = document.getElementById('searchForm');
const input = form.querySelector('.search-input');
const lists = document.querySelectorAll('.courses-list');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const filter = input.value.toLowerCase();

  lists.forEach(list => {
    const items = list.getElementsByTagName('li');
    for (let i = 0; i < items.length; i++) {
      const text = items[i].textContent.toLowerCase();
      if (text.includes(filter)) {
        items[i].style.display = '';
      } else {
        items[i].style.display = 'none';
      }
    }
  });
});

document.getElementById('openProgrammingFromMobile')?.addEventListener('click', function(e) {
    e.preventDefault();
    
    document.getElementById('mobileMenu').style.display = 'none';
    
    catalog.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    catalog.scrollTop = 0;
});

function closeCatalog() {
    document.getElementById('catalog').classList.remove('active');
    document.body.style.overflow = '';
};

function goBackFromCatalog() {
    document.getElementById('catalog').classList.remove('active');
    document.body.style.overflow = '';

    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && mobileMenu.style.display === 'none') {
        mobileMenu.style.display = 'block';
    }
};

