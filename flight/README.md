# JB항공 (JB Airlines) - 항공권 예약 시스템

이 프로젝트는 Next.js와 PostgreSQL(Docker)을 사용하여 구축된 항공권 예약 웹사이트입니다.

## 1. 시작하기 전 준비사항 (Prerequisites)

이 프로젝트를 실행하기 위해선 다음 도구들이 설치되어 있어야 합니다:

- **Node.js** (v18 이상 권장)
- **npm** (Node 패키지 관리자)
- **Docker** & **Docker Compose** (데이터베이스 실행용)

## 2. 설치 및 실행 방법 (Getting Started)

### 1단계: 프로젝트 클론 및 의존성 설치
터미널에서 프로젝트 루트 경로로 이동한 후, 의존성 패키지를 설치합니다.

```bash
npm install
```

### 2단계: 데이터베이스 실행 (Docker)
PostgreSQL 데이터베이스를 Docker 컨테이너로 실행합니다.

```bash
# 백그라운드에서 실행
docker compose up -d
```
> **참고:** `sudo` 권한이 필요한 경우 `sudo docker compose up -d`를 사용하세요.

### 3단계: 데이터베이스 스키마 적용 (Prisma)
Prisma를 사용하여 데이터베이스 테이블을 생성합니다.

```bash
npx prisma migrate dev --name init
```

### 4단계: 개발 서버 실행
Next.js 개발 서버를 실행합니다.

```bash
npm run dev
```
브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하여 사이트를 확인하세요.

## 3. 주요 기능

- **회원가입/로그인**: 이메일 기반 회원가입 및 로그인 (보안 쿠키 세션)
- **항공권 검색 및 예매**: 인기 여행지 목록 조회 및 원클릭 예매
- **예약 관리 (마이페이지)**: 예매한 티켓 목록 조회 및 취소 기능
- **반응형 디자인**: PC 및 모바일 최적화

## 4. 문제 해결

- **500 에러 발생 시**: 데이터베이스가 실행 중인지 확인하세요 (`docker ps`).
- **포트 충돌**: 3000번 포트가 이미 사용 중이라면 `npm run dev -- -p 3001` 등으로 포트를 변경하거나 기존 프로세스를 종료하세요.
