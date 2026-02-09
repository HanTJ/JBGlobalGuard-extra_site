--
-- PostgreSQL database dump
--

\restrict VmiBBcezaKociTpkGuR2oZvCc0IrU762it0QiN9UT0HbKCoK0XBj9SgWkhC9Rt9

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
-- Name: Post; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."Post" (
    id text NOT NULL,
    content text NOT NULL,
    "authorId" text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."Post" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id text NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    name text,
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
-- Data for Name: Post; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."Post" (id, content, "authorId", "createdAt", "updatedAt") FROM stdin;
cmleqdkwl0007ifbk3hu47x21	I've lost all my affection for Korea. I'm really never coming	cmleqd4vr0005ifbkojpzmfbj	2026-02-09 05:27:49.27	2026-02-09 05:27:49.27
cmleqelku000aifbk3fc6i9ah	I got fired again. I have no money. I'm so annoyed.	cmleqe2d00008ifbkphq286lg	2026-02-09 05:28:36.798	2026-02-09 05:28:36.798
cmleqfugc000difbkx4guszwf	Loan Shield 우승!\n했으면... 좋겠다..... 정말로...	cmleqf4lx000bifbkfhxp5ent	2026-02-09 05:29:34.956	2026-02-09 05:29:34.956
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, email, password, name, "createdAt", "updatedAt") FROM stdin;
cmleqd4vr0005ifbkojpzmfbj	U002@kjbank.com	$2b$10$4.9p8bAMMAfW9CsYgMtCreegtA5x4HcTaVDgwLPjxsO2E3x5qAXkC	알렉산드르	2026-02-09 05:27:28.504	2026-02-09 05:27:28.504
cmleqe2d00008ifbkphq286lg	U004@kjbank.com	$2b$10$HTG9rsvJ2BYhM.atpRzX.eNITLIo4TVOSYo6CWQg1PNhaslEw8Xd.	호세	2026-02-09 05:28:11.893	2026-02-09 05:28:11.893
cmleqf4lx000bifbkfhxp5ent	hantj@kjbank.com	$2b$10$tHGDeJgHyoFIkNLR832QJu8LUD50HxnL.WbsHQ3SvGg8r/y1RZsyu	한태종	2026-02-09 05:29:01.462	2026-02-09 05:29:01.462
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
\.


--
-- Name: Post Post_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Post"
    ADD CONSTRAINT "Post_pkey" PRIMARY KEY (id);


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
-- Name: Post Post_authorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."Post"
    ADD CONSTRAINT "Post_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict VmiBBcezaKociTpkGuR2oZvCc0IrU762it0QiN9UT0HbKCoK0XBj9SgWkhC9Rt9

