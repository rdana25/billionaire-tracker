-- Run this in your Supabase SQL Editor

create table if not exists billionaires (
  id            text primary key,
  rank          integer not null,
  name          text not null,
  net_worth     bigint not null,
  change        bigint not null default 0,
  change_percent float not null default 0,
  source        text,
  updated_at    timestamptz default now()
);

-- Anyone can read, only service role can write
alter table billionaires enable row level security;

create policy "public read"
  on billionaires for select
  using (true);

-- Enable real-time for this table
-- (Go to Supabase Dashboard → Database → Replication → enable billionaires)

-- Optional: seed initial data (the cron will do this automatically on first run)
insert into billionaires (id, rank, name, net_worth, change, change_percent, source) values
  ('elon-musk',        1,  'Elon Musk',         340000000000, 0, 0, 'Tesla, SpaceX, X'),
  ('jeff-bezos',       2,  'Jeff Bezos',         228000000000, 0, 0, 'Amazon'),
  ('mark-zuckerberg',  3,  'Mark Zuckerberg',    212000000000, 0, 0, 'Meta'),
  ('larry-ellison',    4,  'Larry Ellison',      194000000000, 0, 0, 'Oracle'),
  ('bill-gates',       5,  'Bill Gates',         158000000000, 0, 0, 'Microsoft, Cascade Investments'),
  ('warren-buffett',   6,  'Warren Buffett',     145000000000, 0, 0, 'Berkshire Hathaway'),
  ('larry-page',       7,  'Larry Page',         138000000000, 0, 0, 'Alphabet, Google'),
  ('jensen-huang',     8,  'Jensen Huang',       127000000000, 0, 0, 'NVIDIA'),
  ('sergey-brin',      9,  'Sergey Brin',        122000000000, 0, 0, 'Alphabet, Google'),
  ('steve-ballmer',    10, 'Steve Ballmer',      117000000000, 0, 0, 'Microsoft')
on conflict (id) do nothing;
