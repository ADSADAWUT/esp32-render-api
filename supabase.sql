create table if not exists public.sensor_logs (
  id bigint generated always as identity primary key,
  temperature double precision not null
    check (temperature between -55 and 125),
  recorded_at timestamptz not null default now()
);

create index if not exists sensor_logs_recorded_at_idx
  on public.sensor_logs (recorded_at desc);
