# React + Vite 카페 프랜차이즈 프로젝트

모먼트 커피 프랜차이즈 랜딩 페이지입니다.
React 19와 Vite를 사용하며, 기능 중심 폴더 구조로 구성했습니다.

## 실행 방법

```powershell
npm run dev
npm run lint
npm run build
npm run preview
```

## 홈 화면 스와이퍼

홈(`/`)의 첫 화면은 Swiper.js로 전체 화면을 채웁니다.

- 슬라이드 4개
- 무한 루프(`loop`)
- 4.5초 자동 재생
- 마우스 드래그와 터치 스와이프
- 이전/다음 버튼과 페이지네이션
- 마우스가 올라가면 자동 재생 일시 정지
- 화면 크기에 맞는 전체 화면 높이

슬라이드 데이터는 `src/features/home/data/homeData.js`의 `heroSlides`에서 관리합니다.
스와이퍼 컴포넌트는 `src/pages/HomePage.jsx`에 있습니다.

## Motion 애니메이션

`motion/react`를 사용해 다음 인터랙션을 적용했습니다.

- 페이지 전환: 진입, 퇴장, 좌우 슬라이드
- 헤더: 위에서 내려오는 진입 애니메이션
- 히어로: 텍스트, 이미지, 배지 순차 등장
- 버튼: 호버 확대와 탭 압축 피드백
- 메뉴 카드: 화면 진입 시 등장 및 호버 상승
- 창업 혜택: 화면 진입 시 좌측 슬라이드 및 호버 이동
- 통계: 순차 등장
- 브랜드 소개: 이미지와 설명의 좌우 등장
- 모바일 메뉴: 열림 상태 표시 애니메이션
- 모션 최소화 설정 사용자의 애니메이션 축소

## 폴더 구조

```text
src/
├── app/
│   ├── App.jsx          # 앱의 최상위 화면 조립
│   └── App.css          # 전체 페이지 스타일
├── components/
│   └── common/
│       ├── Brand.jsx    # 공통 브랜드 로고
│       └── SectionHeading.jsx
├── features/
│   └── home/
│       ├── components/
│       │   ├── Header.jsx
│       │   ├── Hero.jsx
│       │   ├── Stats.jsx
│       │   ├── BrandStory.jsx
│       │   ├── MenuSection.jsx
│       │   ├── MenuCard.jsx
│       │   ├── BenefitsSection.jsx
│       │   ├── Benefit.jsx
│       │   ├── ConsultSection.jsx
│       │   └── Footer.jsx
│       └── data/
│           └── homeData.js
├── pages/
│   ├── HomePage.jsx
│   ├── BrandPage.jsx
│   ├── MenuPage.jsx
│   ├── FranchisePage.jsx
│   ├── ConsultPage.jsx
│   └── NotFoundPage.jsx
├── styles/
│   └── global.css       # 전역 스타일
└── main.jsx             # React 진입점
```

## 구조의 역할

- `app`: 앱 전체를 조립하는 최상위 레이어입니다.
- `components/common`: 여러 기능에서 재사용하는 공통 컴포넌트입니다.
- `features/home`: 홈 페이지에만 사용되는 컴포넌트와 데이터를 모읍니다.
- `features/home/components`: 화면을 구성하는 각 섹션을 하나의 파일로 분리합니다.
- `features/home/data`: 메뉴, 혜택, 통계, 네비게이션 같은 정적 데이터를 관리합니다.
- `pages`: URL별로 표시할 페이지 컴포넌트를 관리합니다.
- `styles`: 브라우저 기본 스타일과 전역 스타일을 관리합니다.

## 실행 흐름

```text
index.html
  -> src/main.jsx
  -> src/app/App.jsx
  -> React Router
  -> src/pages/*
```

`main.jsx`가 React를 시작하고, `App.jsx`가 React Router를 설정합니다.
URL 경로에 따라 `src/pages`의 페이지를 하나씩 표시하며, 페이지 전환 시
페이드와 슬라이드 애니메이션을 실행합니다.

## 주요 파일 설명

### `src/app/App.jsx`

앱의 최상위 컴포넌트입니다.

- 헤더와 푸터를 고정하고, URL에 맞는 페이지를 라우터로 선택합니다.
- 브라우저 주소에 따라 페이지를 선택하는 라우팅을 관리합니다.
- 이전/다음 브라우저 버튼과 직접 URL 접속을 지원합니다.

### `src/pages`

URL별 화면을 담당합니다.

- `/`: 홈 페이지
- `/brand`: 브랜드 소개
- `/menu`: 대표 메뉴
- `/franchise`: 창업 안내
- `/consult`: 상담 안내
- 그 외 주소: 404 페이지

### `src/features/home/components`

홈 페이지의 실제 화면 단위입니다.

- `Header.jsx`: 모바일 메뉴와 상단 네비게이션
- `Hero.jsx`: 메인 소개 영역
- `Stats.jsx`: 운영 지표
- `BrandStory.jsx`: 브랜드 소개
- `MenuSection.jsx`: 대표 메뉴 목록
- `MenuCard.jsx`: 메뉴 카드 한 개
- `BenefitsSection.jsx`: 창업 혜택 목록
- `Benefit.jsx`: 창업 혜택 한 개
- `ConsultSection.jsx`: 상담 안내
- `Footer.jsx`: 하단 정보

### `src/features/home/data/homeData.js`

홈 페이지에서 사용하는 정적 데이터를 모읍니다.

- 메뉴 목록
- 창업 혜택 목록
- 운영 통계
- 네비게이션 목록

데이터 수정은 이 파일에서만 하면 됩니다.

### `src/components/common`

여러 화면에서 재사용할 수 있는 공통 컴포넌트입니다.

- `Brand.jsx`: 브랜드 로고와 이름
- `SectionHeading.jsx`: 공통 섹션 제목

### `src/app/App.css`

홈 페이지의 레이아웃과 디자인을 담당합니다.

### `src/styles/global.css`

전체 앱에 적용되는 기본 스타일입니다.

- 글꼴
- 기본 여백
- 전체 박스 계산 방식
- 포커스 접근성 스타일

## 최적화 규칙

- 컴포넌트는 한 파일에 하나의 주요 역할만 담당합니다.
- 반복되는 카드와 공통 UI는 별도 컴포넌트로 분리합니다.
- 화면에서 사용되는 정적 데이터는 컴포넌트 밖의 데이터 파일로 분리합니다.
- 기능별 파일은 `features` 아래에 함께 둡니다.
- 여러 기능에서 공유하는 UI만 `components/common`에 둡니다.
- 사용하지 않는 Vite 기본 이미지와 아이콘은 제거했습니다.
- 페이지별 컴포넌트를 분리해 필요한 화면만 렌더링합니다.
- 페이지 전환 애니메이션은 모션 최소화 설정을 지원합니다.
