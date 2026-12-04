import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/nextauth-options";

export class UnauthorizedError extends Error {
  constructor(message = "この操作には管理者権限が必要です") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

// Server Action / Route Handler の先頭で呼ぶ。ADMIN 以外（未ログイン含む）は例外を投げる。
// UI 側で操作ボタンを隠すだけでは Server Action を直接呼ばれるため、必ずサーバー側で確認する。
export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "ADMIN") {
    throw new UnauthorizedError();
  }
  return session;
}
