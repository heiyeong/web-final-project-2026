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

// 문의하기 페이지에만 있는 기능
const submitBtn = document.querySelector('#submitBtn');

if (submitBtn) {
  // 콤보박스
  const comboBtn = document.querySelector('.combo-btn');
  const comboList = document.querySelector('.combo-list');
  const comboItems = document.querySelectorAll('.combo-list li');

  comboBtn.addEventListener('click', function () {
    comboList.classList.toggle('open');
  });

  comboItems.forEach(function (item) {
    item.addEventListener('click', function () {
      comboBtn.textContent = item.textContent;
      comboList.classList.remove('open');
    });
  });

  // 폼 에러 확인
  const nameField = document.querySelector('#nameField');
  const emailField = document.querySelector('#emailField');
  const typeField = document.querySelector('#typeField');
  const messageField = document.querySelector('#messageField');

  const nameInput = document.querySelector('#userName');
  const emailInput = document.querySelector('#userEmail');
  const messageInput = document.querySelector('#userMessage');
  const emailMsg = document.querySelector('#emailMsg');

  submitBtn.addEventListener('click', function () {
    if (nameInput.value === '') {
      nameField.classList.add('error');
    } else {
      nameField.classList.remove('error');
    }

    // 이메일은 '글자@글자.com' 같은 형식인지도 확인
    const emailRule = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (emailInput.value === '') {
      emailMsg.textContent = '이메일을 입력해 주세요.';
      emailField.classList.add('error');
    } else if (emailRule.test(emailInput.value) === false) {
      emailMsg.textContent = '이메일 형식이 올바르지 않습니다.';
      emailField.classList.add('error');
    } else {
      emailField.classList.remove('error');
    }

    if (comboBtn.textContent === '선택하세요') {
      typeField.classList.add('error');
    } else {
      typeField.classList.remove('error');
    }

    if (messageInput.value === '') {
      messageField.classList.add('error');
    } else {
      messageField.classList.remove('error');
    }

    // 에러가 하나도 없으면 성공 모달 열기
    const errors = document.querySelectorAll('.field.error');

    if (errors.length === 0) {
      modal.classList.add('open');
    }
  });
}
