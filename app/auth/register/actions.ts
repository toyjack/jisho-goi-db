"use server";

import { userCreate, userFindByEmail } from "@/db/users";
import { redirect } from "next/navigation";

export async function registerUser(data: FormData) {
  const name = data.get("name")?.toString().trim() ?? "";
  const email = data.get("email")?.toString().trim() ?? "";
  const password = data.get("password")?.toString() ?? "";
  const repassword = data.get("repassword")?.toString() ?? "";

  if (!name || !email || !password || password !== repassword) {
    return;
  }

  const existing = await userFindByEmail(email);
  if (existing) {
    return;
  }

  // 公開登録では常に USER ロールを強制し、フォーム由来のロール指定を無視する
  const newUser = await userCreate({ name, email, password, role: "USER" });
  if (newUser) {
    redirect("/api/auth/signin");
  }
}
