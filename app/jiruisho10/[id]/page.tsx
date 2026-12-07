import { notFound } from "next/navigation";
import { jiruisho10FindById } from "@/db/jiruisho10";
import { JIRUISHO10_COLUMNS } from "@/lib/jiruisho10/columns";

// 受領データの 24 列を原文のまま、ファイルの列順で表示する。
// 全角空白・／・○（…）の外字記述を崩さないよう whitespace-pre-wrap で出す。
async function Jiruisho10DetailPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) notFound();

  let row;
  try {
    row = await jiruisho10FindById(id);
  } catch (e) {
    return (
      <div className="p-4">
        <div className="alert alert-error">
          <span>読み込み中にエラーが発生しました: {(e as Error).message}</span>
        </div>
      </div>
    );
  }
  if (!row) notFound();

  return (
    <div className="px-4 pb-8">
      <div className="overflow-x-auto">
        <table className="table w-full">
          <tbody>
            <tr>
              <th className="w-48">ID</th>
              <td>{row.id}</td>
            </tr>
            {JIRUISHO10_COLUMNS.map((col) => (
              <tr key={col.key}>
                <th className="w-48 whitespace-pre-wrap">{col.label}</th>
                <td className="whitespace-pre-wrap break-all">{row[col.key]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Jiruisho10DetailPage;
