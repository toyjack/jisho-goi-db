import { describe, expect, it } from "vitest";
import { decodeSource, parseCsv, toRows } from "./parse";
import { JIRUISHO10_COLUMNS } from "./columns";

const header = JIRUISHO10_COLUMNS.map((c) => c.label).join(",");
const blank = (n: number) => ",".repeat(n);

describe("jiruisho10 取り込み用パーサ", () => {
  it("BOM 付き UTF-16LE をデコードする", () => {
    const text = "雷,イカツチ";
    const body = new Uint8Array(text.length * 2);
    for (let i = 0; i < text.length; i++) {
      body[i * 2] = text.charCodeAt(i) & 0xff;
      body[i * 2 + 1] = text.charCodeAt(i) >> 8;
    }
    const bytes = new Uint8Array(body.length + 2);
    bytes.set([0xff, 0xfe]);
    bytes.set(body, 2);
    expect(decodeSource(bytes)).toBe(text);
  });

  it("全角空白・／・外字記述を原文のまま保持し、id をデータ行番号で振る", () => {
    const chuki = "　　　　　亦作○（雨／品）古文作○（雨／助）／イカツチ";
    const line1 = `1,雷,1,${chuki}${blank(20)}`;
    const line2 = `,〈無〉${blank(22)}`;
    const { rows, badRows } = toRows(parseCsv(`${header}\r\n${line1}\r\n${line2}\r\n`));
    expect(badRows).toEqual([]);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({ id: 1, tsuban: "1", midashi: "雷", chuki });
    expect(rows[1]).toMatchObject({ id: 2, tsuban: "", midashi: "〈無〉" });
  });

  it("引用符内のカンマを 1 つの値として扱う", () => {
    const line = `0,"a,b"${blank(22)}`;
    const { rows } = toRows(parseCsv(`${header}\n${line}\n`));
    expect(rows[0].midashi).toBe("a,b");
  });

  it("列数が 24 でない行を報告する", () => {
    const { rows, badRows } = toRows(parseCsv(`${header}\n1,雷\n`));
    expect(rows).toHaveLength(0);
    expect(badRows).toEqual([{ dataRow: 1, columns: 2 }]);
  });
});
