-- Supabase Schema for SCALPER

create table journal_entries (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users,
  direction text,
  entry_price numeric,
  exit_price numeric,
  r_multiple numeric,
  notes text,
  screenshot_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table accounts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users,
  broker text, -- Apex, FundedNext etc
  balance numeric,
  drawdown_percent numeric,
  status text -- SAFE, CAUTION, DANGER
);

-- Enable RLS etc.
