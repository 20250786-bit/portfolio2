
// 햄버거
const menuBtn = document.querySelector('#hamburger-btn');
const menu = document.querySelector('#menu');

menuBtn.addEventListener('click', () => {
  menu.classList.toggle('active');
});

const menuLinks = document.querySelectorAll('.menu a');
menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
  });
});



const projects = [
  {
    title: 'project 1',
    desc: '공황 & 불안 장애 대처 어플인 패니캣의 UXUI 리디자인을 진행했습니다. 긴급 상황에서 빠르게 대처할 수 있도록 SOS, 위젯, 워치기능을 개선했습니다. 사용자의 상황과 선호에 맞는 맞춤형 마음 관리 활동을 제공하도록 재구성했습니다. 일상에서도 관리할 수 있도록 기능을 확장했습니다.  자세한 Presentation은 다이어리를 터치해보세요!',
    url: 'https://www.figma.com/proto/8z8sXDa01eU7nNiHeVwQi7/%EB%AA%A8%EB%B0%94%EC%9D%BC%EC%84%9C%EB%B9%84%EC%8A%A4%EB%94%94%EC%9E%90%EC%9D%B8?node-id=2649-13129&p=f&t=Do0GFfty4u5es9oR-1&scaling=min-zoom&content-scaling=fixed&page-id=2508%3A25636 ',
    thumbImg: 'C:Users/user/Desktop/111/images/패니캣리디자인_표지.png',
  },
  {
    title: 'project 2',
    desc: '지역경제 침체 문제를 바탕으로 전통시장 활성화 방안을 탐색하고 온누리상품권 개선 중심의 접근에서 지역경제 활성화로 문제 범위를 확장시켰습니다. 지역에 처음 온 여행객을 중심으로 지자체 상인등 온/오프라인 이해관계자를 분석했습니다. 자세한 Presentation은 다이어리를 터치해보세요! ',
    url: 'https://www.figma.com/proto/5ZjFuOpAiWTaNgZQjoJkX7/%EC%84%9C%EB%B9%84%EC%8A%A4%EB%94%94%EC%9E%90%EC%9D%B8%EC%9D%B4%EC%8A%88?node-id=298-578&t=IaHwHjV8NDT7tzcs-1&scaling=min-zoom&content-scaling=fixed&page-id=298%3A577'
  },
  {
    title: 'project 3',
    desc: '뉴스를 접하는 사용자의 관심사를 반영한 개인화 콘텐츠 서비스를 기획했습니다. 다크 테마를 적용해 콘텐츠가 돋보이는 화면 구성과 카드형 레이아웃과 스크롤을 활용한 관심 주제 탐색 UI를 설계했습니다. 자세한 Presentation은 다이어리를 터치해보세요! ',
    url: 'https://www.figma.com/proto/UBhZ6bYtLDFpoO64RM2ZVt/%EC%A0%9C%EB%AA%A9-%EC%97%86%EC%9D%8C?node-id=1-2&t=Q3Zx7vxoEWMr0d48-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1'
  },
];

const cardList = document.querySelector('#binder-track');

projects.forEach((project) => {
  const card = document.createElement('a');
  card.classList.add('diary-card');
  card.href = project.url;
  card.target = '_blank';
  card.rel = 'noopener';

  const diaryBg = document.createElement('img');
  diaryBg.classList.add('diary-bg');

  const text = document.createElement('div');
  text.classList.add('diary-text');

  const title = document.createElement('h3');
  title.classList.add('diary-title', 'font-head');
  title.textContent = project.title;

  const desc = document.createElement('p');
  desc.classList.add('diary-desc', 'font-body');
  desc.textContent = project.desc;

  text.append(title, desc);

  const thumb = document.createElement('div');
  thumb.classList.add('diary-thumb');
  const thumbImg = document.createElement('img');
  thumb.append(thumbImg);

  card.append(diaryBg, text, thumb);
  cardList.append(card);
});



// 팝업
const polaroids = document.querySelectorAll('.polaroid');
const modal = document.querySelector('#polaroid-modal');
const modalImg = document.querySelector('#polaroid-modal-img');
const modalCaption = document.querySelector('#polaroid-modal-caption');
const closeBtn = document.querySelector('#polaroid-close-btn');

polaroids.forEach((polaroid) => {
  polaroid.addEventListener('click', () => {
    modalImg.src = polaroid.dataset.img;
    modalCaption.textContent = polaroid.dataset.caption;
    modal.classList.add('open');
  });
});

closeBtn.addEventListener('click', () => {
  modal.classList.remove('open');
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.classList.remove('open');
  }
});
