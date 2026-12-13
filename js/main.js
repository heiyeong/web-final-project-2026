// 다크모드
const body = document.querySelector('body');
const toggleBtn = document.querySelector('.toggle-btn');

function toggleDarkMode() {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    toggleBtn.textContent = '라이트 모드';
  } else {
    toggleBtn.textContent = '다크 모드';
  }
}

toggleBtn.addEventListener('click', toggleDarkMode);

// 햄버거 메뉴
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');
const gnbLinks = document.querySelectorAll('.gnb-list a');

menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');
});

gnbLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    gnb.classList.remove('open');
  });
});

// 모달 닫기
const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal-close');

modalClose.addEventListener('click', function () {
  modal.classList.remove('open');
});

// 메인 페이지에만 있는 기능
const modalOpen = document.querySelector('.modal-open');

if (modalOpen) {
  AOS.init();

  const swiper = new Swiper('.swiper', {
    loop: true,
    pagination: { el: '.swiper-pagination' },
  });

  modalOpen.addEventListener('click', function () {
    modal.classList.add('open');
  });
}
