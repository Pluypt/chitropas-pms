-- 1. Enum Types
CREATE TYPE public.room_status AS ENUM (
  'VACANT_READY',
  'OCCUPIED',
  'VACANT_DIRTY',
  'VACANT_CLEANING',
  'OUT_OF_ORDER'
);

CREATE TYPE public.booking_status AS ENUM (
  'NEW',
  'PENDING_DEPOSIT',
  'CONFIRMED',
  'CHECKED_IN',
  'CHECKED_OUT',
  'CANCELLED',
  'NO_SHOW'
);

CREATE TYPE public.booking_source AS ENUM (
  'WALKIN',
  'PHONE',
  'LINE',
  'FACEBOOK',
  'OTA',
  'OTHER'
);

CREATE TYPE public.payment_type AS ENUM (
  'DEPOSIT',
  'PARTIAL',
  'FULL',
  'REFUND'
);

CREATE TYPE public.payment_method AS ENUM (
  'CASH',
  'TRANSFER',
  'QR',
  'CARD',
  'OTHER'
);

CREATE TYPE public.payment_status AS ENUM (
  'PAID',
  'PENDING',
  'VOID'
);

CREATE TYPE public.task_type AS ENUM (
  'CLEANING',
  'MAINTENANCE'
);

CREATE TYPE public.task_status AS ENUM (
  'TODO',
  'DOING',
  'DONE',
  'CANCELLED'
);

CREATE TYPE public.user_role AS ENUM (
  'OWNER',
  'FRONT',
  'HK',
  'ACCOUNTING'
);

-- 2. Tables
-- Users
CREATE TABLE public.users (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  role user_role DEFAULT 'FRONT'::user_role NOT NULL,
  phone text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Room Types
CREATE TABLE public.room_types (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  default_price numeric(10,2) NOT NULL,
  max_guests integer NOT NULL,
  amenities jsonb,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Rooms
CREATE TABLE public.rooms (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  room_type_id uuid NOT NULL REFERENCES public.room_types(id) ON DELETE RESTRICT,
  status room_status DEFAULT 'VACANT_READY'::room_status NOT NULL,
  floor integer,
  notes text,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Customers (CRM by Phone)
CREATE TABLE public.customers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  phone text NOT NULL UNIQUE,
  display_name text,
  tags text[],
  notes text,
  consent_marketing boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Bookings
CREATE TABLE public.bookings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_no text UNIQUE,
  customer_id uuid NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
  room_id uuid NOT NULL REFERENCES public.rooms(id) ON DELETE RESTRICT,
  check_in_date date NOT NULL,
  check_out_date date NOT NULL,
  guests integer NOT NULL CHECK (guests >= 1),
  price_per_night numeric(10,2) NOT NULL,
  discount numeric(10,2) DEFAULT 0,
  total_amount numeric(10,2) GENERATED ALWAYS AS ((price_per_night * (check_out_date - check_in_date)) - discount) STORED,
  deposit_amount numeric(10,2) DEFAULT 0,
  source_channel booking_source DEFAULT 'OTHER'::booking_source,
  status booking_status DEFAULT 'NEW'::booking_status NOT NULL,
  special_requests text,
  created_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT check_dates CHECK (check_out_date > check_in_date)
);

-- Payments
CREATE TABLE public.payments (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  amount numeric(10,2) NOT NULL,
  type payment_type NOT NULL,
  method payment_method NOT NULL,
  paid_at timestamp with time zone DEFAULT now(),
  status payment_status DEFAULT 'PAID'::payment_status NOT NULL,
  note text,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

-- Tasks (Housekeeping/Maintenance)
CREATE TABLE public.tasks (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id uuid NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
  type task_type NOT NULL,
  status task_status DEFAULT 'TODO'::task_status NOT NULL,
  due_at timestamp with time zone,
  assigned_to uuid REFERENCES public.users(id) ON DELETE SET NULL,
  photo_urls text[],
  note text,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);
