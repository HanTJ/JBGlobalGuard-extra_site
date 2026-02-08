# JBTwitter

외국인을 위한 글로벌 단문 SNS 서비스 (JBTwitter) 입니다.
전 세계 사람들과 실시간으로 소통할 수 있는 플랫폼을 지향합니다.

## 주요 기능 (Features)

*   **회원가입 (Sign Up)**: 이메일, 이름, 비밀번호를 이용한 간편한 계정 생성
*   **로그인 (Log In)**: 보안이 강화된 세션 기반 로그인 (NextAuth.js)
*   **글쓰기 (Posting)**: 단문 메시지 작성 및 실시간 공유
*   **피드 (Feed)**: 최신순으로 정렬된 사용자들의 게시글 모아보기
*   **반응형 디자인 (Responsive Design)**: 데스크탑 및 모바일 최적화 UI

## 시작하기 (Getting Started)

### 사전 요구사항 (Prerequisites)

*   Node.js 18 이상
*   PostgreSQL 15

### 설치 및 실행 (Installation & Run)

1. **저장소 클론 (Clone Repository)**
   ```bash
   git clone <repository-url>
   cd sns
   ```

2. **패키지 설치 (Install Dependencies)**
   ```bash
   npm install
   ```

3. **환경 변수 설정 (Environment Variables)**
   `.env` 파일을 루트 경로에 생성하고 다음 내용을 추가하세요.
   ```env
   DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/sns_db"
   AUTH_SECRET="your_generated_secret_key" # openssl rand -base64 32 등으로 생성
   ```

4. **데이터베이스 마이그레이션 (Database Migration)**
   ```bash
   npx prisma migrate dev
   ```

5. **개발 서버 실행 (Run Development Server)**
   ```bash
   npm run dev
   ```
   브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하여 확인합니다.

## 기술 스택 (Tech Stack)

*   **Framework**: Next.js 16 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS v4
*   **Database**: PostgreSQL, Prisma
*   **Auth**: NextAuth.js (v5 Beta)
