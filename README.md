[ 포트폴리오 과제] 20250786 임지후
 
1. 기능 체크리스트

Header&메뉴
- 로고 + about me / projects / what i do / contact 메뉴
- 768px 이하 화면에서는 햄버거 버튼으로 메뉴 열고 닫기 가능

Hero
- 직접 편집한 십자가 콜라주 사진 

about me
- 큰 제목("About ")에  me / 디자이너 / 임지후 이 번갈아 타이핑되는 효과
- 자기소개 문단
- 프로필 사진 뒤에 검정 카드+ 흰색 카드 2겹을 깔아서 사진이 겹쳐진 것처럼 보이게 함 (::before, ::after 요소 이용)
- 십자가 콜라주와 About me 사이에 얇은 가로 구분선 추가

My portfolio 
프로젝트
- 카드를 클릭하면 각 프로젝트의 실제 작업한 주소로 새 탭 이동 (target="_blank" 요소 이용)
- 카드에 커서를 올리면 위로 살짝 떠오르는 hover 애니메이션 (transition: transform)

[What I Do]
- 큰 제목("What I ")에 Do / Design / Plan / Make 가 번갈아 타이핑되는 효과
- 폴라로이드 사진 7장을 각도를 다르게 흩어서 배치
- 폴라로이드에 커서를 올리면 들썩이는 hover 애니메이션 (transform: rotate + translateY + scale)
- 폴라로이드를 클릭하면 사진이 커지는 팝업(모달) 표시, 바깥을 클릭하거나 닫기 버튼으로 닫힘,  폴라로이드를 눌러야 설명글을 볼 수 있음

[Contact]
- 이메일·전화·Insta·Pinterest 링크

[반응형]
- 768px 이하 : 메뉴 햄버거로 전환, 다이어리 카드 크기 축소
- 375px 이하 : 섹션 여백·폰트 크기 축소, 폴라로이드는 흩어진 배치 대신 줄맞춤 배치로 전환


2. 사용한 라이브러리

- Typed.js
https://unpkg.com/typed.js@2.1.0/dist/typed.umd.js 

- Google Fonts (Black Han Sans, Sunflower)
  https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Sunflower:wght@300&display=swap


3. 참고한 이미지 출처

- 다이어리 배경 사진 : 핀터레스트에서 다운로드 후 ai편집 
https://pin.it/2ZlfOvttN
- 십자가 콜라주 이미지 : 직접 촬영한 사진을 피그마에서 콜라주
- 프로필·폴라로이드 사진 : 직접 촬영한 사진
- 프로젝트 편지 사진 : 핀터레스트에서 다운로드 후 ai편집
https://pin.it/5zYW7wGuK 
- 로고 이미지 : 텍스트(구글폰트)+그림(핀터레스트
https://pin.it/4FO5lyWlk https://pin.it/5P8p3nOPw




5. 배포 주소 
https://20250786-bit.github.io/portfolio/


6. 
[AI 사용 서약]
본 과제의 코드, 디자인, 글은 생성형 AI(ChatGPT, Claude,
Gemini, Copilot 등)를 사용하지 않고 직접 작성했습니다.
참고한 자료는 아래 "참고 사이트"에 모두 적었으며,
제출한 코드에 대해 설명을 요청받으면 직접 설명할 수 있습니다.
 
학번: 20250786
이름: 임지후
날짜: 2026. 12. 07
