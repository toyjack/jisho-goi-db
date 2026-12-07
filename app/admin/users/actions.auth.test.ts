// 管理画面のユーザー CRUD 用 Server Action が ADMIN 以外を拒否することを保証する契約テスト。
import { beforeEach, describe, expect, it, vi } from "vitest";

const { getServerSession, usersDbMock } = vi.hoisted(() => ({
  getServerSession: vi.fn(),
  usersDbMock: {
    userCreate: vi.fn(),
    userUpdate: vi.fn(),
    userDeleteById: vi.fn(),
  },
}));

vi.mock("next-auth", () => ({ getServerSession }));
vi.mock("@/lib/nextauth-options", () => ({ authOptions: {} }));
vi.mock("@/db/users", () => usersDbMock);
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));

import { createAdminUser, deleteAdminUser, updateAdminUser } from "./actions";
import { UnauthorizedError } from "@/lib/auth-guard";

const sessionFor = (role: string) => ({
  user: { id: "1", name: "admin", email: "admin@example.com", role },
  expires: "2999-01-01",
});

const createFormData = (overrides: Record<string, string> = {}) => {
  const fd = new FormData();
  fd.set("name", "テスト太郎");
  fd.set("email", "test@example.com");
  fd.set("password", "secret123");
  fd.set("role", "ADVANCED_USER");
  for (const [k, v] of Object.entries(overrides)) {
    fd.set(k, v);
  }
  return fd;
};

const updateFormData = (overrides: Record<string, string> = {}) => {
  const fd = new FormData();
  fd.set("name", "更新太郎");
  fd.set("email", "updated@example.com");
  fd.set("password", "");
  fd.set("role", "USER");
  for (const [k, v] of Object.entries(overrides)) {
    fd.set(k, v);
  }
  return fd;
};

const deleteFormData = () => {
  const fd = new FormData();
  fd.set("userId", "user-123");
  return fd;
};

const writeActions = [
  {
    name: "createAdminUser",
    call: () => createAdminUser(createFormData()),
    dbFn: usersDbMock.userCreate,
  },
  {
    name: "updateAdminUser",
    call: () => updateAdminUser("user-123", updateFormData()),
    dbFn: usersDbMock.userUpdate,
  },
  {
    name: "deleteAdminUser",
    call: () => deleteAdminUser(deleteFormData()),
    dbFn: usersDbMock.userDeleteById,
  },
];

const deniedSessions = [
  { label: "未ログイン", session: null },
  { label: "USER", session: sessionFor("USER") },
  { label: "ADVANCED_USER", session: sessionFor("ADVANCED_USER") },
  { label: "role なし", session: { user: {}, expires: "2999-01-01" } },
];

beforeEach(() => {
  vi.clearAllMocks();
});

describe.each(writeActions)("$name の権限チェック", ({ call, dbFn }) => {
  it.each(deniedSessions)("$label は拒否され DB に書き込まない", async ({ session }) => {
    getServerSession.mockResolvedValue(session);

    await expect(call()).rejects.toBeInstanceOf(UnauthorizedError);
    expect(dbFn).not.toHaveBeenCalled();
  });

  it("ADMIN は DB に書き込める", async () => {
    getServerSession.mockResolvedValue(sessionFor("ADMIN"));

    await expect(call()).resolves.toBeUndefined();
    expect(dbFn).toHaveBeenCalledTimes(1);
  });
});

describe("管理端ユーザー操作の入力検証", () => {
  beforeEach(() => {
    getServerSession.mockResolvedValue(sessionFor("ADMIN"));
  });

  it("updateAdminUser はパスワード未入力時に password フィールドを送らない", async () => {
    await updateAdminUser("user-123", updateFormData({ password: "" }));

    expect(usersDbMock.userUpdate).toHaveBeenCalledWith("user-123", {
      name: "更新太郎",
      email: "updated@example.com",
      role: "USER",
    });
  });

  it("不正なロール値は拒否する", async () => {
    await expect(
      createAdminUser(createFormData({ role: "SUPERADMIN" }))
    ).rejects.toThrow("不正なロールが指定されました");
    expect(usersDbMock.userCreate).not.toHaveBeenCalled();
  });
});
