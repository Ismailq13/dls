create table if  not exists players (
    id serial primary key,
    name text not null,
    device_id text unique not null,
    rating integer not null default 1000,
    wins integer not null default 0,
    losses integer not null default 0,
    draws integer not null default 0
);

create table if not exists words (
    id serial primary key,
    english text unique not null,
    indonesian text unique not null,
    rank integer not null
);

create table if not exists duels (
    id serial primary key,
    player1_id integer references players(id),
    player2_id integer references players(id),
    vs_bot boolean not null default false,
    score1 integer not null,
    score2 integer not null,
    winner_id integer references players(id),
    created_ar timestamptz not null default now()
)