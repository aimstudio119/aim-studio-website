# AIM STUDIO

AIM STUDIO의 광고·브랜드 콘텐츠 포트폴리오 홈페이지입니다.

## 구성

- HOME / WORK / ABOUT / CONTACT
- 프로젝트 검색과 카테고리 필터, 영상 재생
- 우잉, 삼양 불닭, 노티드, CJ프레시웨이 영상
- 파킹프렌즈·키플링 이미지 미리보기
- 문의 폼은 메일 앱을 열며 서버에서 메일을 직접 발송하지 않습니다.
- 문의 이메일: ai.moonlightent@gmail.com

## 배포

공개 GitHub 저장소와 GitHub Pages를 사용합니다.
Settings → Pages → Source를 GitHub Actions로 선택합니다.
main 브랜치 변경 시 .github/workflows/pages.yml이 public/ 폴더를 배포합니다.
사용자 지정 도메인은 아직 연결하지 않았습니다.

## 수정과 로컬 확인

홈페이지 파일은 public/ 안에 있습니다.

- index.html: 콘텐츠와 프로젝트 카드
- home.css / styles.css: 디자인과 반응형 레이아웃
- app.js: 검색·필터·영상·문의 폼 동작
- assets/: 공개용 이미지와 웹 최적화 영상

```sh
python3 -m http.server 8000 --directory public
```

검색 엔진 색인은 시안 검토 기간 동안 noindex로 제한합니다.
이 설정은 접근 제한 기능이 아니며 공개 주소로 누구나 접속할 수 있습니다.
