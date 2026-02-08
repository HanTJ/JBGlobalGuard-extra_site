# GEMINI.md - 개발 가이드 및 기술 스펙

이 문서는 **JBTwitter** 프로젝트의 기술 스택, 개발 환경, 코딩 스타일 및 주의사항을 기술합니다.
향후 유사한 웹 서비스 개발 시 이 문서를 참고하여 동일한 기술 환경을 구축할 수 있습니다.

## 1. 기술 스택 및 버전 (Tech Stack & Versions)

| 구분 | 기술명 (Name) | 버전 (Version) | 비고 |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js | **16.1.6** | App Router 사용 |
| **Language** | TypeScript | **^5** | Strict 모드 권장 |
| **UI Library** | React | **19.2.3** | Server Components 기본 사용 |
| **Styling** | Tailwind CSS | **^4** | Utility-first CSS |
| **Database** | PostgreSQL | **15** | Local Docker 또는 설치형 |
| **ORM** | Prisma | **^5.22.0** | Schema-first 접근 |
| **Auth** | NextAuth.js | **^5.0.0-beta.30** | Credentials Provider 사용 |
| **Validation** | Zod | **^4.3.6** | 스키마 검증 |
| **Utility** | date-fns | **^4.1.0** | 날짜/시간 포맷팅 (ko locale) |
| **Package Manager** | npm | - | - |

## 2. 데이터베이스 설정 (Database Configuration)

*   **Database**: PostgreSQL 15
*   **Connection String**: `postgresql://USER:PASSWORD@HOST:PORT/DB_NAME`
*   **Schema Management**: Prisma Schema (`prisma/schema.prisma`)를 통해 관리합니다.
*   **Migration**: `npx prisma migrate dev` 명령어로 DB 스키마 변경 사항을 반영합니다.

### 주요 모델 (Models)
*   **User**: 사용자 정보 (id, name, email, password 등)
*   **Post**: 게시글 정보 (id, content, authorId, createdAt 등)

## 3. 코딩 스타일 및 디자인 패턴 (Coding Style & Guidelines)

### 3.1 Next.js App Router
*   **Server Components**: 기본적으로 모든 컴포넌트는 서버 컴포넌트로 작성합니다.
*   **Client Components**: `useState`, `useEffect` 등 클라이언트 훅이 필요한 경우에만 파일 최상단에 `'use client';`를 선언합니다.
*   **Server Actions**: 데이터 변형(Mutation) 작업(로그인, 글쓰기 등)은 `src/lib/actions.ts` 등에 정의된 **Server Actions**를 사용합니다.

### 3.2 Styling (Tailwind CSS)
*   별도의 CSS 파일 생성을 지양하고 Tailwind Utility Class를 사용합니다.
*   반응형 디자인을 위해 `sm:`, `md:`, `lg:` 프리픽스를 적극 활용합니다.
*   다크 모드 지원을 위해 `dark:` 프리픽스를 사용하며, `next-themes` 등의 설정이 필요할 수 있습니다 (현재는 시스템 설정 또는 클래스 기반).

### 3.3 TypeScript & Validation
*   **IntelliSense**: IDE의 자동 완성을 위해 타입을 명시적으로 정의합니다.
*   **Runtime Validation**: API 요청 데이터 처리는 **Zod**를 사용하여 런타임 유효성 검사를 수행합니다 (`safeParse` 등 활용).

### 3.4 Localization (한국어화)
*   모든 UI 텍스트(레이블, 버튼, 에러 메시지 등)는 **한국어**로 작성합니다.
*   날짜 표시는 `date-fns`의 `ko` 로케일을 사용하여 "약 5분 전"과 같은 형태로 표시합니다.

## 4. 개발 주의사항 (Development Precautions)

1.  **환경 변수 (.env)**
    *   `DATABASE_URL`과 `AUTH_SECRET`은 필수이며, 보안을 위해 저장소에 커밋하지 않습니다.
    *   `AUTH_SECRET`은 NextAuth v5 동작에 필수적입니다.

2.  **인증 (Authentication)**
    *   BCrypt를 사용하여 비밀번호를 해싱하여 저장합니다.
    *   API 보호를 위해 `auth()` 헬퍼를 사용하여 세션을 검증합니다.

3.  **데이터베이스 마이그레이션**
    *   스키마 변경 시 반드시 `npx prisma migrate dev`를 실행하여 마이그레이션 파일을 생성하고 DB를 동기화합니다.
    *   직접 DB를 수정하는 것보다 Prisma Schema 수정을 우선합니다.

4.  **린트 (Linting)**
    *   `npm run lint`를 통해 코드 품질을 유지합니다.
    *   `any` 타입 사용을 지양합니다.

---
이 문서는 2026년 1월 31일 기준으로 작성되었습니다.
새로운 프로젝트 시작 시 위 기술 스택과 가이드를 참고하여 환경을 구성하십시오.
