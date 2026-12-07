import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Jiruisho10Row } from "@/lib/jiruisho10/columns";

// 十巻本『伊呂波字類抄』は自建 Supabase（racvyoxv-dev と同じインスタンス）の public.jiruisho10 にある。
// lib/supabase/server.ts は cookie 前提の SSR クライアントなので使わず、読み取り専用の素のクライアントを作る。
export const PAGE_SIZE = 50;

export type Jiruisho10ListItem = Pick<
  Jiruisho10Row,
  "id" | "tsuban" | "midashi" | "hen" | "bu" | "cho_gyo"
>;

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY が設定されていません"
    );
  }
  client = createClient(url, key, {
    auth: { persistSession: false },
    // 再取り込み後に古い結果が残らないよう Next.js の fetch キャッシュを使わない
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
  return client;
}

// ILIKE のワイルドカードを文字として扱う
function escapeLike(s: string): string {
  return s.replace(/[\\%_]/g, (c) => `\\${c}`);
}

// 見出語に q を含む行を原書順（id 順）に返す。q が空なら全件。
export async function jiruisho10SearchByChar(q: string, page: number) {
  const from = (page - 1) * PAGE_SIZE;
  let query = getClient()
    .from("jiruisho10")
    .select("id,tsuban,midashi,hen,bu,cho_gyo", { count: "exact" })
    .order("id")
    .range(from, from + PAGE_SIZE - 1);
  if (q) query = query.ilike("midashi", `%${escapeLike(q)}%`);

  const { data, count, error } = await query;
  if (error) throw new Error(error.message);
  return { items: (data ?? []) as Jiruisho10ListItem[], count: count ?? 0 };
}

export async function jiruisho10FindById(id: number) {
  const { data, error } = await getClient()
    .from("jiruisho10")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data as Jiruisho10Row | null;
}
