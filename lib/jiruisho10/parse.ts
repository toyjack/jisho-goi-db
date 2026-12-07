import { JIRUISHO10_COLUMNS, type Jiruisho10Row } from "./columns";

// 受領ファイル（BOM 付き UTF-16LE、CRLF、半角カンマ区切り）をデコードする。
// BOM が無い場合は UTF-8 とみなす。
export function decodeSource(bytes: Uint8Array): string {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder("utf-16le").decode(bytes.subarray(2));
  }
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return new TextDecoder("utf-8").decode(bytes.subarray(3));
  }
  return new TextDecoder("utf-8").decode(bytes);
}

// RFC 4180 準拠の最小 CSV パーサ。"..." 内のカンマ・改行と "" のエスケープに対応する。
// 値の前後の空白（全角空白を含む）は原文の一部なので削らない。
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"' && field === "") {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  // 末尾などの完全な空行は除く
  return rows.filter((r) => !(r.length === 1 && r[0] === ""));
}

export interface ParseResult {
  rows: Jiruisho10Row[];
  // 列数が 24 でない行（ファイル上のデータ行番号と実際の列数）
  badRows: { dataRow: number; columns: number }[];
}

// 1 行目を表頭として読み飛ばし、2 行目以降を id = 1, 2, … の行に変換する。
export function toRows(records: string[][]): ParseResult {
  const [header, ...data] = records;
  if (!header || header.length !== JIRUISHO10_COLUMNS.length) {
    throw new Error(
      `表頭の列数が ${header?.length ?? 0} です（期待値 ${JIRUISHO10_COLUMNS.length}）`
    );
  }
  const rows: Jiruisho10Row[] = [];
  const badRows: ParseResult["badRows"] = [];
  data.forEach((values, index) => {
    const dataRow = index + 1;
    if (values.length !== JIRUISHO10_COLUMNS.length) {
      badRows.push({ dataRow, columns: values.length });
      return;
    }
    const row = { id: dataRow } as Jiruisho10Row;
    JIRUISHO10_COLUMNS.forEach((col, i) => {
      row[col.key] = values[i];
    });
    rows.push(row);
  });
  return { rows, badRows };
}
