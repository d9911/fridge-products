<div align="center">
  <img src="../apps/web/public/favicon.svg" width="96" height="96" alt="Fridge 로고">

  # Fridge

  **냉장고에 무엇이 있고, 무엇부터 먹어야 하는지.**

  유통기한, 재고 가치, 차트를 한 화면에 보여 주는 식품 대시보드. 라이트와 다크 테마를 지원합니다.

  [English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md) · [한국어](README.ko.md)

  [![실행](https://img.shields.io/badge/%EC%8B%A4%ED%96%89-make%20dev-01d4e5?style=for-the-badge&labelColor=131619)](#빠른-시작)
  [![CI](https://github.com/d9911/fridge-products/actions/workflows/ci.yml/badge.svg)](https://github.com/d9911/fridge-products/actions/workflows/ci.yml)
  [![Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-4e49ff)](../LICENSE)

  ![React](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
  ![Express](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
  ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white)
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

</div>

![Fridge 대시보드, 다크 테마](images/dashboard-en-dark.jpg)

## 주요 기능

- 개요: 재고, 곧 만료되는 식품, 상한 식품, 재고 가치.
- 14일 유통기한 타임라인, 카테고리 링 차트, 30일 입고 추이, 신선도 막대.
- "먼저 드세요": 3일 안에 만료되는 식품을 가까운 순서로.
- 식품 목록: 검색, 카테고리와 신선도 필터, 대화 상자에서 추가와 수정.
- 계정: 자신의 식품만 수정하고 먹을 수 있으며, 서버에서도 확인합니다.
- 라이트와 다크 테마, 러시아어와 영어. 선택은 브라우저에 저장됩니다.

## 미리 보기

| | |
| --- | --- |
| ![개요 · 라이트 · 러시아어](images/dashboard-ru-light.jpg) | ![제품 · 다크 · 영어](images/products-en-dark.jpg) |
| 개요 · 라이트 · 러시아어 | 제품 · 다크 · 영어 |
| ![제품 · 라이트 · 러시아어](images/products-ru-light.jpg) | ![Fridge 2022 · 데스크톱](images/legacy-ru-dark.jpg) |
| 제품 · 라이트 · 러시아어 | Fridge 2022 · 데스크톱 |

<p align="center">
  <img src="images/phone-en-dark.jpg" width="24%" alt="휴대폰 · 다크">
  <img src="images/phone-ru-light.jpg" width="24%" alt="휴대폰 · 라이트">
  <img src="images/legacy-phone-dark.jpg" width="24%" alt="Fridge 2022 · 휴대폰">
  <br>
  <sub>휴대폰 · 다크 · 휴대폰 · 라이트 · Fridge 2022 · 휴대폰</sub>
</p>

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| **웹 앱** | ![React 19](https://img.shields.io/badge/React%2019-149ECA?logo=react&logoColor=white) ![TypeScript 6](https://img.shields.io/badge/TypeScript%206-3178C6?logo=typescript&logoColor=white) ![Vite 8](https://img.shields.io/badge/Vite%208-646CFF?logo=vite&logoColor=white) ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white) ![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white) ![SCSS modules](https://img.shields.io/badge/SCSS%20modules-CC6699?logo=sass&logoColor=white) ![Feature-Sliced Design](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7) |
| **API** | ![Node.js 24+](https://img.shields.io/badge/Node.js%2024+-5FA04E?logo=nodedotjs&logoColor=white) ![Express 5](https://img.shields.io/badge/Express%205-222222?logo=express&logoColor=white) ![zod 4](https://img.shields.io/badge/zod%204-3E67B1?logo=zod&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![Sequelize CLI](https://img.shields.io/badge/Sequelize%20CLI-52B0E7?logo=sequelize&logoColor=white) ![Multer](https://img.shields.io/badge/Multer-222222) ![Nodemailer](https://img.shields.io/badge/Nodemailer-22B573) |
| **레거시 앱 (2022)** | ![Express 4](https://img.shields.io/badge/Express%204-222222?logo=express&logoColor=white) ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white) ![Bootstrap 5](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white) ![Gulp 5](https://img.shields.io/badge/Gulp%205-CF4647?logo=gulp&logoColor=white) ![Sass](https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white) |
| **품질** | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white) ![node:test](https://img.shields.io/badge/node:test-5FA04E?logo=nodedotjs&logoColor=white) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/Prettier-1A2B34?logo=prettier&logoColor=white) ![Steiger](https://img.shields.io/badge/Steiger-6C5CE7) ![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white) |
| **실행과 배포** | ![Docker Compose](https://img.shields.io/badge/Docker%20Compose-2496ED?logo=docker&logoColor=white) ![nginx](https://img.shields.io/badge/nginx-009639?logo=nginx&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white) ![Make](https://img.shields.io/badge/Make-6D00CC?logo=gnu&logoColor=white) |

## 프로젝트 구조

```text
fridge-products/
├── apps/
│   ├── api/                 # Express 5 + TypeScript REST API
│   │   ├── src/             # 앱, 설정, DB 풀, 세션, 업로드
│   │   │   └── modules/     # 리소스별 라우터: auth, categories, products
│   │   └── db/              # Sequelize CLI 마이그레이션과 시드
│   ├── web/                 # React 19 + Vite, Feature-Sliced Design
│   │   ├── public/          # 파비콘, 터치 아이콘, 소셜 미리 보기
│   │   └── src/
│   │       ├── app/         # 라우터, 레이아웃, 프로바이더, 디자인 토큰
│   │       ├── pages/       # 개요, 제품, 로그인, 404
│   │       ├── widgets/     # 사이드바, KPI, 차트, 표
│   │       ├── features/    # 로그인, 제품 대화상자, 먹기, 필터, 테마, 언어
│   │       ├── entities/    # 제품, 카테고리, 세션
│   │       └── shared/      # HTTP 클라이언트, 설정, i18n, UI 키트, 차트
│   └── legacy/              # 2022년 앱: Express 4 + Handlebars
│       ├── views/           # Handlebars 템플릿
│       ├── assets/          # SCSS와 브라우저 JS, Gulp로 빌드
│       └── gulpfile.js      # 빌드: Bootstrap + SCSS → public/
├── deploy/compose.yaml      # Docker Compose: db, api, web, legacy
├── docs/                    # 번역, 변경 기록, 스크린샷, 원래 과제
├── Makefile                 # 모든 명령의 진입점
└── LICENSE                  # Apache 2.0
```

전체 API와 설정은 [영어 README](../README.md)에 있습니다.

## 빠른 시작

Node.js 24 이상, Docker, `make`가 필요합니다.

```bash
make install
make db migrate seed
make dev
```

http://localhost:5174 를 열고 `demo@fridge.local`, 비밀번호 `demo`로 로그인하세요.

전체 스택을 컨테이너로 실행하려면 `make up` (http://localhost:8081), 중지는 `make down`. `make check`는 CI와 같이 타입, ESLint, Prettier, FSD 규칙, 테스트를 실행합니다.

## Fridge 2022: 레거시 앱

2022년의 첫 버전(Express, Handlebars, Bootstrap, Gulp)이 `apps/legacy`에서 같은 데이터베이스와 사진으로 계속 동작합니다. `make legacy`로 http://localhost:3005 에서 열 수 있습니다.

![Fridge 2022](images/legacy-ru-light.jpg)

## 라이선스

[Apache 2.0](../LICENSE) · © 2022–2026 d9911.
