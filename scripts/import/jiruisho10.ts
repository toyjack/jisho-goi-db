// 十巻本『伊呂波字類抄』試作データの取り込み。
//
// 使い方:
//   bun scripts/import/jiruisho10.ts <ファイル> --dry-run   # 解析と検査のみ、サーバーに接続しない
//   bun scripts/import/jiruisho10.ts --migrate             # テーブル作成 SQL を実行（再実行しても安全）
//   bun scripts/import/jiruisho10.ts <ファイル>             # 全行削除 → 全行投入
//
// 接続先は自建 Supabase（NEXT_PUBLIC_SUPABASE_URL）。書き込みには SUPABASE_SERVICE_ROLE_KEY を使う。
// DB のポートは外部に公開されていないため、すべて API ゲートウェイ（Kong）経由で行う。
// 削除と投入は 1 トランザクションではないので、途中で失敗したら再実行すること（結果は同じになる）。
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { decodeSource, parseCsv, toRows } from "../../lib/jiruisho10/parse";

const BATCH_SIZE = 500;
const MIGRATION = join(
  import.meta.dir,
  "../../supabase/migrations/20261207000000_jiruisho10.sql"
);

function env(name: string): string {
  const v = process.env[name];
  if (!v) {
    console.error(`環境変数 ${name} が設定されていません`);
    process.exit(1);
  }
  return v;
}

// http:// の URL は https:// へリダイレクトされ、その際 fetch が Authorization ヘッダーを落とす
// （スキームが変わると別オリジン扱い）。すると service_role ではなく anon として扱われ書き込みが拒否されるので、
// 先にリダイレクト先のオリジンを解決しておく。
async function resolveOrigin(url: string): Promise<string> {
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/`, { redirect: "manual" });
  const loc = res.headers.get("location");
  return res.status >= 300 && res.status < 400 && loc ? new URL(loc, url).origin : url;
}

// self-hosted Supabase の postgres-meta（/pg/query、service_role のみ許可）で SQL を実行する
async function migrate(url: string, key: string) {
  const res = await fetch(`${url}/pg/query`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: readFileSync(MIGRATION, "utf8") }),
  });
  if (!res.ok) {
    console.error(`マイグレーション失敗: HTTP ${res.status}\n${await res.text()}`);
    console.error("Studio の SQL Editor でマイグレーションファイルを実行しても同じ結果になります。");
    process.exit(1);
  }
  console.log("マイグレーション完了");
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const file = args.find((a) => !a.startsWith("--"));

  if (args.includes("--migrate")) {
    await migrate(await resolveOrigin(env("NEXT_PUBLIC_SUPABASE_URL")), env("SUPABASE_SERVICE_ROLE_KEY"));
    if (!file) return;
  }
  if (!file) {
    console.error("取り込むファイルのパスを指定してください");
    process.exit(1);
  }

  const { rows, badRows } = toRows(parseCsv(decodeSource(readFileSync(file))));
  console.log(`読み込み: ${rows.length + badRows.length} 行`);
  if (badRows.length > 0) {
    console.error(`列数が 24 でない行が ${badRows.length} 行あります:`);
    for (const b of badRows) console.error(`  データ行 ${b.dataRow}: ${b.columns} 列`);
    process.exit(1);
  }
  console.log("列数異常: 0 行");
  if (dryRun) {
    console.log("--dry-run のためサーバーには書き込みません");
    return;
  }

  const supabase = createClient(
    await resolveOrigin(env("NEXT_PUBLIC_SUPABASE_URL")),
    env("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false } }
  );
  const table = () => supabase.from("jiruisho10");

  const del = await table().delete().gte("id", 0);
  if (del.error) throw new Error(`削除失敗: ${del.error.message}`);

  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const { error } = await table().insert(rows.slice(i, i + BATCH_SIZE));
    if (error) throw new Error(`投入失敗（${i + 1} 行目から）: ${error.message}`);
  }

  const { count, error } = await table().select("id", { count: "exact", head: true });
  if (error) throw new Error(`件数確認失敗: ${error.message}`);
  console.log(`投入: ${count} 行`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
