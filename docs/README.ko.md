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
  ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
  ![FSD](https://img.shields.io/badge/Feature--Sliced%20Design-6C5CE7)
  ![Vite](https://img.shields.io/badge/Vite%208-646CFF?logo=vite&logoColor=white)
  ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?logo=reactquery&logoColor=white)
  ![React Router](https://img.shields.io/badge/React%20Router-CA4245?logo=reactrouter&logoColor=white)
  ![Zod](https://img.shields.io/badge/zod-3E67B1?logo=zod&logoColor=white)
  ![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?logo=sequelize&logoColor=white)
  ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)
  ![nginx](https://img.shields.io/badge/nginx-009639?logo=nginx&logoColor=white)
  ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

  **Legacy app:** ![Handlebars](https://img.shields.io/badge/Handlebars-000000?logo=handlebarsdotjs&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap%205-7952B3?logo=bootstrap&logoColor=white) ![Gulp](https://img.shields.io/badge/Gulp%205-CF4647?logo=gulp&logoColor=white) ![Express 4](https://img.shields.io/badge/Express%204-222222?logo=express&logoColor=white)

</div>

![Fridge 대시보드, 다크 테마](images/dashboard-en-dark.jpg)

## 주요 기능

- 개요: 재고, 곧 만료되는 식품, 상한 식품, 재고 가치.
- 14일 유통기한 타임라인, 카테고리 링 차트, 30일 입고 추이, 신선도 막대.
- "먼저 드세요": 3일 안에 만료되는 식품을 가까운 순서로.
- 식품 목록: 검색, 카테고리와 신선도 필터, 대화 상자에서 추가와 수정.
- 계정: 자신의 식품만 수정하고 먹을 수 있으며, 서버에서도 확인합니다.
- 라이트와 다크 테마, 러시아어와 영어. 선택은 브라우저에 저장됩니다.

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

## 구조

`apps/api`는 Express 5, TypeScript, zod, PostgreSQL이며 마이그레이션은 Sequelize CLI를 사용합니다. `apps/web`은 React 19와 Vite로 만들었고 [Feature-Sliced Design](https://feature-sliced.design)을 따릅니다. 차트는 라이브러리 없이 SVG와 CSS로 그립니다. API와 설정 전체는 [영어 README](../README.md)에 있습니다.

## 라이선스

[Apache 2.0](../LICENSE) · © 2022–2026 d9911.
