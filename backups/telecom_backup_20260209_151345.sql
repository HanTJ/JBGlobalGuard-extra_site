--
-- PostgreSQL database dump
--

\restrict ihldFmWlMdRlHCRhmrji9YD2ORKUQuzTTc6EOADiKeR7aDa92dsqXZfALVCi7Kz

-- Dumped from database version 15.15 (Debian 15.15-1.pgdg13+1)
-- Dumped by pg_dump version 15.15 (Debian 15.15-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Payment; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Payment" (
    id text NOT NULL,
    "subscriptionId" text NOT NULL,
    amount integer NOT NULL,
    status text DEFAULT 'COMPLETED'::text NOT NULL,
    "paidAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Payment" OWNER TO postgres;

--
-- Name: Plan; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Plan" (
    id text NOT NULL,
    name text NOT NULL,
    description text,
    price integer NOT NULL,
    data text NOT NULL,
    minutes text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Plan" OWNER TO postgres;

--
-- Name: Subscription; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Subscription" (
    id text NOT NULL,
    "userId" text NOT NULL,
    "planId" text NOT NULL,
    status text DEFAULT 'ACTIVE'::text NOT NULL,
    "startDate" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "nextBillingDate" timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Subscription" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id text NOT NULL,
    name text,
    email text NOT NULL,
    password text NOT NULL,
    role text DEFAULT 'USER'::text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO postgres;

--
-- Data for Name: Payment; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Payment" (id, "subscriptionId", amount, status, "paidAt") FROM stdin;
cmlerrabv000901o8ph3ut5io	cmlerr7i7000801o884xpgjkv	65000	COMPLETED	2026-01-23 06:06:28.363
cmlerrr37000b01o89bn1ykrv	cmlerro9c000a01o8lg5pbv7t	45000	COMPLETED	2026-01-23 06:06:28.363
\.


--
-- Data for Name: Plan; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Plan" (id, name, description, price, data, minutes, "createdAt", "updatedAt") FROM stdin;
cmlerkyks0000f82kkag54lm9	베이직 요금제 (Basic Plan)	합리적인 가격의 기본 데이터 및 통화 제공	30000	5GB	100분	2026-02-09 06:01:33.196	2026-02-09 06:01:33.196
cmlerkykw0001f82kbt5zhmvy	프리미엄 무제한 (Premium Unlimited)	데이터와 통화 걱정 없는 완전 무제한 요금제	65000	무제한	무제한	2026-02-09 06:01:33.201	2026-02-09 06:01:33.201
cmlerkyl20002f82kr37n9in3	투어리스트 7일 (Tourist 7 Days)	단기 여행객을 위한 데이터 중심 요금제	15000	3GB/일	0분	2026-02-09 06:01:33.207	2026-02-09 06:01:33.207
cmlerkylc0003f82ky786spxy	알뜰 데이터 10GB (Budget Data)	통화는 적게, 데이터는 넉넉하게	45000	10GB	30분	2026-02-09 06:01:33.216	2026-02-09 06:01:33.216
\.


--
-- Data for Name: Subscription; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Subscription" (id, "userId", "planId", status, "startDate", "nextBillingDate", "createdAt", "updatedAt") FROM stdin;
cmlerq3df000501o8jcwwpko3	cmlerms1s000001o88a77psww	cmlerkyks0000f82kkag54lm9	ACTIVE	2026-01-01 06:05:32.691	2026-01-23 06:05:32.687	2026-02-09 06:05:32.691	2026-02-09 06:05:32.691
cmlerqj9f000601o8321bnby5	cmlern99a000101o8m2nqrxvy	cmlerkyks0000f82kkag54lm9	ACTIVE	2026-01-01 06:05:32.691	2026-01-25 06:05:32.687	2026-02-09 06:05:53.283	2026-02-09 06:05:53.283
cmlerqw4y000701o8ywnd49b6	cmlernmoe000201o8bkytxeiv	cmlerkyks0000f82kkag54lm9	ACTIVE	2026-01-01 06:05:32.691	2026-01-24 06:05:32.687	2026-02-09 06:06:09.969	2026-02-09 06:06:09.969
cmlerr7i7000801o884xpgjkv	cmlero2te000301o8aqy0oejl	cmlerkykw0001f82kbt5zhmvy	ACTIVE	2026-01-01 06:05:32.691	2026-02-23 06:05:32.687	2026-02-09 06:06:24.703	2026-02-09 06:06:24.703
cmlerro9c000a01o8lg5pbv7t	cmlerogqm000401o8hjz3qgw0	cmlerkylc0003f82ky786spxy	ACTIVE	2026-01-01 06:05:32.691	2026-02-23 06:05:32.687	2026-02-09 06:06:46.416	2026-02-09 06:06:46.416
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, name, email, password, role, "createdAt", "updatedAt") FROM stdin;
cmlerms1s000001o88a77psww	응우옌	U001@kjbank.com	$2b$10$NAx0gaBm1hdIHdEcIC8g8eKFLx28Dff/GvoGJ7/kyMq/go8aOOg5u	USER	2026-02-09 06:02:58.048	2026-02-09 06:02:58.048
cmlern99a000101o8m2nqrxvy	알렉산드르	U002@kjbank.com	$2b$10$6i.DXNSHe4b3GTXH03WEA.5ycURobQLphGXrF.AxXXF01huu4PfAu	USER	2026-02-09 06:03:20.35	2026-02-09 06:03:20.35
cmlernmoe000201o8bkytxeiv	왕위	U003@kjbank.com	$2b$10$s51jflW/DmhiaipEyzQvPuPzUrlf0C/R9duXx0BrQft3nXZHrxLOS	USER	2026-02-09 06:03:37.742	2026-02-09 06:03:37.742
cmlero2te000301o8aqy0oejl	호세	U004@kjbank.com	$2b$10$NTmGrGbdu21/VhYQ7kWLGezbbntjkwZ0RQlV23EAWRMjePmQ55nSq	USER	2026-02-09 06:03:58.658	2026-02-09 06:03:58.658
cmlerogqm000401o8hjz3qgw0	루스탐	U005@kjbank.com	$2b$10$B6DB/nbP42j6s3BdgVoH0.PZBNEpMRyQJskcPYiBGdwlQMkRr0GVC	USER	2026-02-09 06:04:16.702	2026-02-09 06:04:16.702
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
\.


--
-- Name: Payment Payment_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payment"
    ADD CONSTRAINT "Payment_pkey" PRIMARY KEY (id);


--
-- Name: Plan Plan_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Plan"
    ADD CONSTRAINT "Plan_pkey" PRIMARY KEY (id);


--
-- Name: Subscription Subscription_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Subscription"
    ADD CONSTRAINT "Subscription_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: Payment Payment_subscriptionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Payment"
    ADD CONSTRAINT "Payment_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES public."Subscription"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Subscription Subscription_planId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Subscription"
    ADD CONSTRAINT "Subscription_planId_fkey" FOREIGN KEY ("planId") REFERENCES public."Plan"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Subscription Subscription_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Subscription"
    ADD CONSTRAINT "Subscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict ihldFmWlMdRlHCRhmrji9YD2ORKUQuzTTc6EOADiKeR7aDa92dsqXZfALVCi7Kz

