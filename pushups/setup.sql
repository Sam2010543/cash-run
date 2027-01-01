-- 365 push-ups 2027: eenmalig uitvoeren in Supabase (SQL Editor > New query > Run).

create table if not exists public.checks (
  p    smallint not null check (p in (1, 2)),          -- 1 = Sam, 2 = Coen
  d    smallint not null check (d between 1 and 365),  -- dag van het jaar
  ts   bigint   not null,                              -- moment van afvinken (ms)
  path text     not null,                              -- bestand in de bucket "videos"
  kind text     not null check (kind in ('video', 'image')),
  dur  integer  not null default 0,
  rate real     not null default 1,
  primary key (p, d)
);

alter table public.checks enable row level security;
grant select, insert, delete on public.checks to anon;

create policy "checks lezen"       on public.checks for select to anon using (true);
create policy "checks toevoegen"   on public.checks for insert to anon with check (true);
create policy "checks verwijderen" on public.checks for delete to anon using (true);

-- Openbare bucket voor de video's, maximaal 10 MB per bestand.
insert into storage.buckets (id, name, public, file_size_limit)
values ('videos', 'videos', true, 10485760)
on conflict (id) do nothing;

create policy "videos lezen"       on storage.objects for select to anon using (bucket_id = 'videos');
create policy "videos toevoegen"   on storage.objects for insert to anon with check (bucket_id = 'videos');
create policy "videos verwijderen" on storage.objects for delete to anon using (bucket_id = 'videos');
