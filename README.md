# 나의 친구 — Premium Luxury Final Project

## 파일 구성
- index.html: 우정 소개, 이미지, 영상 영역
- friends.html: 친구 소개 카드, 리스트, 우정 가치 표
- moments.html: 추억 갤러리, 기록표, 방명록 폼
- css/style.css: 프리미엄 럭셔리 스타일 및 반응형 CSS3
- js/main.js: 다국어 전환 및 방명록 저장 요청
- api/guestbook.js: Vercel 서버리스 API 및 MongoDB 저장
- Friends_Presentation.pptx: 한국어 발표 자료 (8장)

## Vercel 및 MongoDB 설정
1. MongoDB Atlas에서 데이터베이스 사용자를 만들고 네트워크 접근을 허용합니다. 배포 환경에 맞는 IP 접근 정책을 설정하세요.
2. Vercel 프로젝트의 **Settings → Environment Variables**에서 `MONGODB_URI`를 추가하고 Atlas 연결 문자열을 값으로 입력합니다. URI는 HTML/JavaScript에 넣거나 저장소에 커밋하지 마세요.
3. Vercel에 배포하면 방명록이 `friends_journal` 데이터베이스의 `guestbook` 컬렉션에 저장됩니다.
4. 로컬에서 API를 테스트하려면 Vercel 프로젝트에 연결된 뒤 환경 변수를 설정하고 `vercel env pull .env.local`로 내려받아 `vercel dev`를 실행하세요. `.env.local`은 Git에 추가하지 마세요.

## 실행 방법
1. ZIP 압축을 해제합니다.
2. VS Code에서 이 폴더를 엽니다.
3. 정적 화면만 확인할 때는 `index.html`을 Live Server로 실행합니다. 방명록 저장 기능은 Vercel 프로젝트에서 배포하거나 `vercel dev`로 실행해야 합니다.
4. 상단 메뉴에서 세 페이지를 확인합니다.

## 과제 요소
HTML5, CSS3, 텍스트, 그림, 동영상, 리스트, 표, 폼 양식, MongoDB 연동 방명록, 3개 HTML 페이지 이상, PPT 발표 자료 포함.

외부 이미지와 웹폰트는 인터넷 연결이 필요합니다. 방명록을 저장하려면 Vercel의 `MONGODB_URI` 환경 변수가 필요합니다. 친구 A/B/C는 예시이므로 실제 친구의 이름, 성격, 사진, 추억으로 꼭 수정하세요.
