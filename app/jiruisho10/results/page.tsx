import Link from "next/link";
import { jiruisho10SearchByChar, PAGE_SIZE } from "@/db/jiruisho10";

async function Jiruisho10ResultsPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | undefined };
}) {
  const q = (searchParams?.midashi ?? "").trim();
  const page = Math.max(1, Number.parseInt(searchParams?.page ?? "1", 10) || 1);

  let result;
  try {
    result = await jiruisho10SearchByChar(q, page);
  } catch (e) {
    return (
      <div className="p-4">
        <div className="alert alert-error">
          <span>検索中にエラーが発生しました: {(e as Error).message}</span>
        </div>
      </div>
    );
  }

  const { items, count } = result;
  const lastPage = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const pageHref = (p: number) =>
    `/jiruisho10/results?${new URLSearchParams({ midashi: q, page: String(p) })}`;

  return (
    <>
      <div className="divider">
        <h2>検索結果：{count}件</h2>
      </div>

      {count === 0 ? (
        <div className="p-4">
          <div className="alert alert-info">
            <span>該当する見出語はありません。</span>
          </div>
        </div>
      ) : (
        <>
          <div className="relative overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>通し番号</th>
                  <th>見出語</th>
                  <th>所属篇</th>
                  <th>所属部</th>
                  <th>所在　丁・行</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.tsuban}</td>
                    <td>
                      <Link href={`/jiruisho10/${item.id}`} className="link link-hover kbd">
                        {item.midashi || "（空欄）"}
                      </Link>
                    </td>
                    <td>{item.hen}</td>
                    <td>{item.bu}</td>
                    <td>{item.cho_gyo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-center gap-4 py-4">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} className="btn btn-sm">
                前へ
              </Link>
            ) : (
              <span className="btn btn-sm btn-disabled">前へ</span>
            )}
            <span>
              {page} / {lastPage}
            </span>
            {page < lastPage ? (
              <Link href={pageHref(page + 1)} className="btn btn-sm">
                次へ
              </Link>
            ) : (
              <span className="btn btn-sm btn-disabled">次へ</span>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default Jiruisho10ResultsPage;
