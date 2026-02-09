--
-- PostgreSQL database dump
--

\restrict 6ukSAdebANiNTXyyFElkqWjNIwo9Zv4CMBCa2RBjmHaEx3s0Luc8sLVzvQzj0nQ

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

--
-- Name: TicketStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TicketStatus" AS ENUM (
    'BOOKED',
    'CANCELLED'
);


ALTER TYPE public."TicketStatus" OWNER TO postgres;

--
-- Name: TicketType; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."TicketType" AS ENUM (
    'ONEWAY',
    'ROUNDTRIP'
);


ALTER TYPE public."TicketType" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: FLIGHT_TICKETS; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."FLIGHT_TICKETS" (
    ticket_id text NOT NULL,
    ticket_type public."TicketType" DEFAULT 'ONEWAY'::public."TicketType" NOT NULL,
    destination text NOT NULL,
    booking_date timestamp(3) without time zone NOT NULL,
    status public."TicketStatus" DEFAULT 'BOOKED'::public."TicketStatus" NOT NULL,
    price double precision NOT NULL,
    "userId" text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public."FLIGHT_TICKETS" OWNER TO postgres;

--
-- Name: User; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."User" (
    id text NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    name text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."User" OWNER TO postgres;

--
-- Data for Name: FLIGHT_TICKETS; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."FLIGHT_TICKETS" (ticket_id, ticket_type, destination, booking_date, status, price, "userId", "createdAt", "updatedAt") FROM stdin;
e2c8268f-962d-4a4b-b44c-901129ae0d45	ONEWAY	중국 베이징	2026-02-17 00:00:00	BOOKED	70	4a1623b6-0be3-43ea-a7b1-2a1406ce22f1	2026-02-09 05:12:20.359	2026-02-09 05:12:20.359
94880be7-5f63-496d-91d5-3176c0ecffa1	ONEWAY	필리핀 세부	2026-02-17 00:00:00	BOOKED	50	41714204-4f63-4aab-9638-d3219ab83fec	2026-02-09 05:13:28.317	2026-02-09 05:13:28.317
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."User" (id, email, password, name, "createdAt") FROM stdin;
4a1623b6-0be3-43ea-a7b1-2a1406ce22f1	U003@kjbank.com	937e8d5fbb48bd4949536cd65b8d35c426b80d2f830c5c308e2cdec422ae2244	왕위	2026-02-09 05:12:08.966
41714204-4f63-4aab-9638-d3219ab83fec	U004@kjbank.com	937e8d5fbb48bd4949536cd65b8d35c426b80d2f830c5c308e2cdec422ae2244	호세	2026-02-09 05:13:14.858
\.


--
-- Name: FLIGHT_TICKETS FLIGHT_TICKETS_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."FLIGHT_TICKETS"
    ADD CONSTRAINT "FLIGHT_TICKETS_pkey" PRIMARY KEY (ticket_id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: FLIGHT_TICKETS FLIGHT_TICKETS_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."FLIGHT_TICKETS"
    ADD CONSTRAINT "FLIGHT_TICKETS_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict 6ukSAdebANiNTXyyFElkqWjNIwo9Zv4CMBCa2RBjmHaEx3s0Luc8sLVzvQzj0nQ

