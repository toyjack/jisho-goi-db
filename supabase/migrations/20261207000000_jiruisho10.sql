-- 十巻本『伊呂波字類抄』（jiruisho10）試作テーブル
-- 対象は自建 Supabase インスタンスのみ（既存の racvyoxv-dev 用インスタンスには適用しない）。
-- 24 列の原文をそのまま text で保持し、清書や派生列は作らない。

create extension if not exists pg_trgm with schema extensions;

create table if not exists public.jiruisho10 (
  id          integer primary key,  -- 受領ファイル内のデータ行番号（1 始まり）。全件到着時に変わり得る
  tsuban      text not null default '',  -- 通し番号
  midashi     text not null default '',  -- 見出語
  mojisu      text not null default '',  -- 見出語の文字数
  chuki       text not null default '',  -- 注記
  "on"        text not null default '',  -- 音
  on_gendai   text not null default '',  -- 音（現代仮名遣）
  kun         text not null default '',  -- 訓
  kun_gendai  text not null default '',  -- 訓（現代仮名遣）
  goshu       text not null default '',  -- 語種
  gi          text not null default '',  -- 義
  jitai       text not null default '',  -- 字体
  jukugo      text not null default '',  -- 熟語
  shutten     text not null default '',  -- 出典
  sonota      text not null default '',  -- その他
  hen         text not null default '',  -- 所属篇
  bu          text not null default '',  -- 所属部
  maki        text not null default '',  -- 所在　巻
  cho_gyo     text not null default '',  -- 所在　丁・行
  page        text not null default '',  -- 所在　頁（汲古書院）
  bu_tsuban   text not null default '',  -- 篇別部別通し番号
  bu_gosu     text not null default '',  -- 当該篇部総語数
  gakushuin   text not null default '',  -- 学習院本
  sankanbon   text not null default '',  -- 三巻本『色葉字類抄』
  biko        text not null default ''   -- 備考
);

create index if not exists jiruisho10_midashi_trgm
  on public.jiruisho10 using gin (midashi extensions.gin_trgm_ops);

-- 公開は読み取り専用。Supabase の既定権限で付く書き込み権限を外す。
alter table public.jiruisho10 enable row level security;
revoke all on table public.jiruisho10 from anon, authenticated;
grant select on table public.jiruisho10 to anon, authenticated;
-- 取り込みスクリプトは service_role（RLS をバイパス）で書き込む
grant all on table public.jiruisho10 to service_role;

drop policy if exists "jiruisho10_public_read" on public.jiruisho10;
create policy "jiruisho10_public_read"
  on public.jiruisho10
  for select
  to anon, authenticated
  using (true);
