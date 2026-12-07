"use server";

import { userCreate, userDeleteById, userUpdate } from "@/db/users";
import { requireAdmin } from "@/lib/auth-guard";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const ALLOWED_ROLES = new Set(["USER", "ADVANCED_USER", "ADMIN"]);

function parseRole(raw: FormDataEntryValue | null, fallback?: string): string | undefined {
  const value = raw?.toString().trim();
  if (!value) return fallback;
  if (!ALLOWED_ROLES.has(value)) {
    throw new Error("不正なロールが指定されました");
  }
  return value;
}

export async function createAdminUser(data: FormData) {
  await requireAdmin();

  const name = data.get("name")?.toString().trim() ?? "";
  const email = data.get("email")?.toString().trim() ?? "";
  const password = data.get("password")?.toString() ?? "";
  const role = parseRole(data.get("role"), "USER");

  if (!email || !password) {
    throw new Error("メールアドレスとパスワードは必須です");
  }

  await userCreate({ name, email, password, role });
  revalidatePath("/admin/users");
  redirect("/admin/users");
}

export async function updateAdminUser(userId: string, data: FormData) {
  await requireAdmin();

  const name = data.get("name")?.toString().trim() ?? "";
  const email = data.get("email")?.toString().trim() ?? "";
  const password = data.get("password")?.toString() ?? "";
  const role = parseRole(data.get("role"));

  const payload: {
    name: string;
    email: string;
    role?: string;
    password?: string;
  } = { name, email };

  if (role) {
    payload.role = role;
  }
  if (password) {
    payload.password = password;
  }

  await userUpdate(userId, payload);
  revalidatePath("/admin/users");
  redirect("/admin/users");
}

export async function deleteAdminUser(data: FormData) {
  await requireAdmin();

  const userId = data.get("userId")?.toString().trim() ?? "";
  if (!userId) {
    throw new Error("ユーザーIDが指定されていません");
  }

  await userDeleteById(userId);
  revalidatePath("/admin/users");
  redirect("/admin/users");
}
