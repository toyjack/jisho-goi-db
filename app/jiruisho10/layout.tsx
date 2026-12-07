import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import Jiruisho10Form from "./Jiruisho10Form";

export const metadata: Metadata = {
  title: "十巻本伊呂波字類抄データベース - [辞書語彙データベース]",
  description: "十巻本『伊呂波字類抄』データベース（試作）",
};

function Jiruisho10Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto h-full">
      <div className="p-10">
        <h2 className="text-3xl font-bold">
          <Link href="/jiruisho10">十巻本伊呂波字類抄データベース</Link>
          <span className="badge badge-lg badge-secondary ml-2">試作</span>
          <span className="badge badge-lg ml-2">伊篇のみ</span>
        </h2>
      </div>

      <label
        htmlFor="drawer"
        className="h-auto w-full btn btn-primary drawer-button lg:hidden"
      >
        検索パネルを開く
      </label>

      <div className="drawer lg:drawer-open h-max">
        <input id="drawer" type="checkbox" className="drawer-toggle" />

        <div className="drawer-content">{children}</div>

        <div className="drawer-side min-h-screen">
          <label htmlFor="drawer" className="drawer-overlay"></label>
          <div className="rounded-lg p-4 w-80 bg-base-200 text-base-content z-10">
            <Suspense fallback={<div>loading...</div>}>
              <Jiruisho10Form />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Jiruisho10Layout;
