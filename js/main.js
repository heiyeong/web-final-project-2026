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
