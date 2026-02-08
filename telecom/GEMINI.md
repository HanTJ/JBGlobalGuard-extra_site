# GEMINI.md - 개발 가이드 및 기술 스펙

이 문서는 **JBTelecom** 프로젝트의 기술 스택, 개발 환경, 코딩 스타일 및 주의사항을 기술합니다.
향후 유사한 웹 서비스 개발 시 이 문서를 참고하여 동일한 기술 환경을 구축할 수 있습니다.

## 1. 기술 스택 및 버전 (Tech Stack & Versions)

| 구분 | 기술명 (Name) | 버전 (Version) | 비고 |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js | **16.1.6** | App Router 사용 |
| **Language** | TypeScript | **^5** | Strict 모드 권장 |
| **UI Library** | React | **19.2.3** | Server Components 기본 사용 |
| **Styling** | Tailwind CSS | **^4** | Utility-first CSS |
| **Database** | PostgreSQL | **15** | Local Docker 또는 설치형 |
| **ORM** | Prisma | **^7.3.0** | Adapter-pg 사용 필수 |
| **Validation** | Zod | **^4.3.6** | 스키마 검증 |
| **Utility** | date-fns | **^4.1.0** | 날짜/시간 포맷팅 (ko locale) |
| **Package Manager** | npm | - | - |

## 2. 데이터베이스 설정 (Database Configuration)

*   **Database**: PostgreSQL 15
*   **Connection String**: `postgresql://USER:PASSWORD@HOST:PORT/DB_NAME`
*   **Schema Management**: Prisma Schema (`prisma/schema.prisma`)를 통해 관리합니다.
*   **Migration**: `npx prisma migrate dev` 명령어로 DB 스키마 변경 사항을 반영합니다.

## 3. 코딩 스타일 및 디자인 패턴 (Coding Style & Guidelines)

### 3.1 Next.js App Router
*   **Server Components**: 기본적으로 모든 컴포넌트는 서버 컴포넌트로 작성합니다.
*   **Client Components**: `useState`, `useEffect` 등 클라이언트 훅이 필요한 경우에만 파일 최상단에 `'use client';`를 선언합니다.
*   **Dynamic Route Params**: Next.js 15+에서는 dynamic route의 `params`가 Promise입니다. 반드시 `await params` 후 속성에 접근해야 합니다. (예: `const { id } = await params`)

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

## 4. 개발 주의사항 및 트러블슈팅 (Development Precautions)

1.  **환경 변수 (.env)**
    *   `DATABASE_URL`과 `AUTH_SECRET`은 필수이며, 보안을 위해 저장소에 커밋하지 않습니다.

2.  **인증 (Authentication)**
    *   BCrypt를 사용하여 비밀번호를 해싱하여 저장합니다.
    *   API 보호를 위해 `auth()` 헬퍼를 사용하여 세션을 검증합니다.
    *   **로그인 리다이렉트**: Server Action에서 `signIn` 사용 시 `redirectTo: '/dashboard'` 옵션을 명시해야 로그인 후 원하는 페이지로 이동합니다.

3.  **데이터베이스 (Prisma v7+)**
    *   Prisma v7 이상에서는 `new PrismaClient()` 생성자에 `datasources` 속성을 직접 전달하는 방식이 변경되었습니다.
    *   안정적인 연결을 위해 `@prisma/adapter-pg`와 `pg` 드라이버를 사용하여 Prisma Client를 초기화해야 합니다. (`lib/prisma.ts` 참조)

4.  **프로젝트 설정**
    *   프로젝트 생성 시 현재 폴더(`.`)를 루트로 하여 생성합니다.
    *   모든 문서는 한국어로 작성합니다.

---
이 문서는 2026년 2월 2일 기준으로 업데이트되었습니다.
새로운 프로젝트 시작 시 위 기술 스택과 가이드를 참고하여 환경을 구성하십시오.
