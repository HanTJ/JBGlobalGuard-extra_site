# JBTelecom

외국인을 위한 한국 통신사 가입 및 요금 납부 서비스 웹사이트입니다.
Next.js 15+, Tailwind CSS, PostgreSQL, Prisma를 사용하여 구축되었습니다.

## 주요 기능 (Features)

*   **다국어 지원 프리미엄 디자인**: 외국인이 쉽게 접근할 수 있는 직관적이고 세련된 UI.
*   **회원가입 및 인증**: NextAuth.js를 이용한 이메일 기반 회원가입 및 로그인.
*   **요금제 조회 및 가입**: 다양한 모바일 요금제(데이터 중심, 통화 중심 등) 비교 및 즉시 가입.
*   **마이 페이지 (Dashboard)**: 실시간 이용 현황 조회 및 월별 납부 내역 확인.

## 시작하기 (Getting Started)

### 필수 요구사항
*   Node.js 18.17 이상
*   PostgreSQL 15 이상

### 설치 및 실행

1.  **프로젝트 클론 및 의존성 설치**
    ```bash
    git clone <repository-url>
    cd telecom
    npm install
    ```

2.  **환경 변수 설정**
    최상위 경로에 `.env` 파일을 생성하고 다음 정보를 입력하세요.
    ```env
    DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/telecom_db"
    AUTH_SECRET="임의의_비밀_키_생성"
    ```

3.  **데이터베이스 설정 및 시딩**
    데이터베이스 스키마를 생성하고 초기 요금제 데이터를 입력합니다.
    ```bash
    # 마이그레이션 실행
    npx prisma migrate dev
    
    # 초기 데이터(요금제) 생성
    npx tsx prisma/seed.ts
    ```

4.  **개발 서버 실행**
    ```bash
    npm run dev
    ```
    브라우저에서 `http://localhost:3000`으로 접속합니다.

## 사용 방법 (Usage)

1.  **회원가입**: 홈페이지 또는 상단 메뉴의 '회원가입'을 통해 계정을 생성합니다.
2.  **로그인**: 생성한 계정으로 로그인합니다.
3.  **요금제 가입**:
    *   '요금제' 메뉴로 이동하여 원하는 요금제의 '가입하기' 버튼을 클릭합니다.
    *   가입 확인 페이지에서 '구독 및 결제하기'를 클릭하면 가입이 완료됩니다.
4.  **이용 현황 확인**:
    *   로그인 후 상단 메뉴의 '내 정보'를 클릭하여 대시보드로 이동합니다.
    *   현재 이용 중인 요금제와 결제 내역을 확인할 수 있습니다.

## 기술 스택 (Tech Stack)

*   **Framework**: Next.js 16 (App Router)
*   **CSS**: Tailwind CSS v4
*   **Database**: PostgreSQL, Prisma ORM (v7 + Adapter)
*   **Auth**: NextAuth.js (v5 Beta)
*   **Deploy**: Vercel (Optional)
