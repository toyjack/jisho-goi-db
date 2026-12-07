import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/nextauth-options";

export class UnauthorizedError extends Error {
  constructor(message = "この操作には管理者権限が必要です") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export function isAdvancedOrAdmin(role?: string | null): boolean {
  return role === "ADMIN" || role === "ADVANCED_USER";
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

// 内部閲覧系（色葉字類抄注釈など）の Server Action 先頭で呼ぶ。ADVANCED_USER / ADMIN 以外は拒否する。
export async function requireAdvancedUserOrAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || !isAdvancedOrAdmin(session.user?.role)) {
    throw new UnauthorizedError("この操作には閲覧権限が必要です");
  }
  return session;
}
