# JB Projects (Flight, SNS, Telecom)

JB 마이크로서비스 프로젝트 저장소입니다. Flight(항공), SNS(소셜), Telecom(통신) 3개의 독립된 Next.js 서비스와 공유 PostgreSQL 데이터베이스로 구성되어 있습니다.

## 🚀 시작하기 (Quick Start)

이 프로젝트는 Docker Compose를 사용하여 모든 서비스를 통합 실행합니다.

### 1-Click 초기화 (데이터베이스 리셋 및 시딩)

최초 실행 시 또는 데이터를 초기화하고 싶을 때 아래 스크립트를 실행하세요.
이 스크립트는 **기존 DB 데이터를 모두 삭제**하고, 테이블을 새로 생성한 뒤 **기초 데이터(요금제 등)**를 자동으로 입력합니다.

```bash
./reset-and-seed.sh
```

**스크립트 수행 작업:**
1.  `docker compose down -v`: 실행 중인 컨테이너 중지 및 **DB 볼륨 영구 삭제**
2.  `docker compose up -d`: 컨테이너 재생성 및 실행 (Postgres, Flight, SNS, Telecom)
3.  **DB 대기**: PostgreSQL이 준비될 때까지 대기
4.  **마이그레이션**: 각 프로젝트(Flight, SNS, Telecom)의 Prisma 스키마를 DB에 적용
5.  **데이터 시딩**: Telecom 서비스의 필수 요금제 데이터(Plan) 자동 삽입

### 서비스 접속 정보

초기화가 완료되면 브라우저에서 아래 주소로 접속할 수 있습니다.

| 서비스 | URL | 포트 | 설명 |
| :--- | :--- | :--- | :--- |
| **Flight** (JB항공) | [http://localhost:39810](http://localhost:39810) | `39810` | 항공권 예매 서비스 |
| **SNS** (JB트위터) | [http://localhost:39820](http://localhost:39820) | `39820` | 소셜 네트워크 서비스 |
| **Telecom** (JB텔레콤) | [http://localhost:39830](http://localhost:39830) | `39830` | 통신사 가입 서비스 |

---

## 🛠️ 기술 스택 및 환경

- **Docker**: `node:20-slim` (Base Image), `postgres:15` (Database)
- **Framework**: Next.js 15+ (App Router)
- **ORM**: Prisma (Flight/SNS: v5, Telecom: v7)
- **Shared DB**: `flight_db`, `sns_db`, `telecom_db` (Single Postgres Container)

## ⚠️ 문제 해결 (Troubleshooting)

- **로그인 에러 (UntrustedHost)**: `reset-and-seed.sh`를 통해 컨테이너가 재시작되면 `AUTH_TRUST_HOST` 설정이 적용되어 해결됩니다.
- **Prisma 에러**: 로컬에서 마이그레이션 실행 시 `DATABASE_URL`이 `localhost:5432`를 가리키고 있는지 확인하세요. 스크립트가 이를 자동으로 처리합니다.
