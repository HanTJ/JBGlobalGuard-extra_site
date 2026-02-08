# JB항공 프로젝트 개발 문서 (GEMINI.md)

이 문서는 **JB항공(JB Airlines)** 프로젝트의 전체 기능 요약, 기술 스택, 그리고 향후 기능 추가를 위한 가이드를 담고 있습니다.

## 1. 프로젝트 개요

JB항공은 사용자가 쉽고 빠르게 항공권을 예매하고 관리할 수 있는 모던 웹 애플리케이션입니다. Next.js의 최신 기능인 App Router를 기반으로 구축되었으며, Prisma ORM과 PostgreSQL을 통해 안정적인 데이터 관리를 수행합니다.

### 기술 스택
- **Frontend Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL 15 (Docker Container)
- **ORM**: Prisma (v5)
- **Authentication**: Custom Session (Cookie-based), Hash (SHA-256)

## 2. 구현된 기능 상세

### A. 사용자 인증 (Authentication)
- **회원가입**: `/api/auth/register` 엔드포인트. 비밀번호는 SHA-256으로 해시 처리되어 저장됩니다.
- **로그인**: `/api/auth/login`. 성공 시 `httpOnly` 쿠키에 세션 정보를 저장합니다.
- **세션 확인**: `/api/auth/me`. 쿠키를 통해 현재 로그인한 사용자를 식별합니다.

### B. 항공권 예매 (Booking)
- **메인 페이지 (`app/page.tsx`)**: 추천 여행지 목록(Mock Data)을 보여주며, '예약하기' 버튼을 통해 즉시 예약 프로세스를 시작합니다.
- **예약 API**: `POST /api/bookings`. 로그인된 사용자만 호출 가능하며, `FLIGHT_TICKETS` 테이블에 데이터를 생성합니다.

### C. 예약 관리 (Dashboard)
- **대시보드 (`app/dashboard/page.tsx`)**: 사용자의 모든 예약 내역을 최신순으로 조회합니다.
- **예약 취소**: 사용자는 자신의 예약을 취소할 수 있으며, 이 경우 DB의 상태 컬럼이 `CANCELLED`로 업데이트됩니다.

## 3. 데이터베이스 스키마 구조

### User 모델
- `id`: 사용자 고유 ID (UUID)
- `email`: 이메일 (로그인 ID)
- `password`: 암호화된 비밀번호
- `name`: 사용자 이름

### FlightTicket 모델
- `ticket_id`: 티켓 고유 ID
- `ticket_type`: `ONEWAY`(편도) 또는 `ROUNDTRIP`(왕복)
- `destination`: 도착지 (예: 프랑스 파리)
- `price`: 가격
- `booking_date`: 비행 날짜
- `status`: `BOOKED`(예약됨) 또는 `CANCELLED`(취소됨)
- `user_id`: 예약한 사용자의 ID (Foreign Key)

## 4. 디렉토리 구조

```
/
├── app/
│   ├── (auth)/         # 로그인/회원가입 페이지 그룹
│   ├── api/            # 백엔드 API 라우트
│   ├── components/     # 재사용 가능한 UI 컴포넌트 (Navbar 등)
│   ├── dashboard/      # 마이페이지
│   ├── layout.tsx      # 전역 레이아웃
│   └── page.tsx        # 메인 홈 페이지
├── lib/
│   └── prisma.ts       # Prisma Client 싱글톤 인스턴스
├── prisma/
│   └── schema.prisma   # 데이터베이스 스키마 정의
├── public/             # 정적 이미지 및 파일
└── docker-compose.yml  # DB 실행 설정
```

## 5. 향후 기능 추가 가이드

이 프로젝트를 확장하기 위해 다음 단계를 참고하세요.

### 결제 시스템 연동 (Payment)
현재는 결제가 시뮬레이션(Mock)으로 처리되어 있습니다.
1. `app/page.tsx`의 `handleBook` 함수에서 결제 모듈 호출 로직을 추가하세요.
2. 결제 성공 시에만 `/api/bookings` API를 호출하도록 변경하세요.

### 어드민 페이지 (Admin)
1. `User` 모델에 `role` (ADMIN/USER) 필드를 추가하세요.
2. `app/admin` 경로를 생성하고, 관리자만 접근 가능한 미들웨어를 설정하세요.
3. 모든 사용자의 예약 현황을 조회하고 관리하는 기능을 구현할 수 있습니다.

### 이메일 발송 (Notification)
1. `POST /api/bookings` 성공 시, Resend나 Nodemailer 같은 라이브러리를 사용하여 유저 이메일로 바우처를 전송하는 로직을 추가하세요.

## 6. 유지보수 및 참고사항

- **Prisma 스키마 변경 시**: `prisma/schema.prisma`를 수정한 후 반드시 `npx prisma migrate dev`를 실행하여 DB와 클라이언트를 동기화해야 합니다.
- **Next.js 버전**: 현재 최신 Next.js 버전을 사용 중이므로, `cookies()` 사용 시 `await`를 붙여야 하는 비동기 처리에 유의하세요.
