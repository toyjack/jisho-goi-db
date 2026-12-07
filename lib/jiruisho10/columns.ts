// 十巻本『伊呂波字類抄』データの 24 列。並びは受領ファイルの列順と一致させる。
// 取り込みスクリプト（scripts/import/jiruisho10.ts）と画面表示の両方がこの定義を使う。
export const JIRUISHO10_COLUMNS = [
  { key: "tsuban", label: "通し番号" },
  { key: "midashi", label: "見出語" },
  { key: "mojisu", label: "見出語の文字数" },
  { key: "chuki", label: "注記" },
  { key: "on", label: "音" },
  { key: "on_gendai", label: "音（現代仮名遣）" },
  { key: "kun", label: "訓" },
  { key: "kun_gendai", label: "訓（現代仮名遣）" },
  { key: "goshu", label: "語種" },
  { key: "gi", label: "義" },
  { key: "jitai", label: "字体" },
  { key: "jukugo", label: "熟語" },
  { key: "shutten", label: "出典" },
  { key: "sonota", label: "その他" },
  { key: "hen", label: "所属篇" },
  { key: "bu", label: "所属部" },
  { key: "maki", label: "所在　巻" },
  { key: "cho_gyo", label: "所在　丁・行" },
  { key: "page", label: "所在　頁（汲古書院）" },
  { key: "bu_tsuban", label: "篇別部別通し番号" },
  { key: "bu_gosu", label: "当該篇部総語数" },
  { key: "gakushuin", label: "学習院本" },
  { key: "sankanbon", label: "三巻本『色葉字類抄』" },
  { key: "biko", label: "備考" },
] as const;

export type Jiruisho10ColumnKey = (typeof JIRUISHO10_COLUMNS)[number]["key"];

// DB の 1 行。id はファイル内のデータ行番号（1 始まり）、他は原文をそのまま保持する。
export type Jiruisho10Row = { id: number } & Record<Jiruisho10ColumnKey, string>;
