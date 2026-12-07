// 公開ユーザー登録 Server Action の入力検証・重複拒否・ロール固定を保証する契約テスト。
import { beforeEach, describe, expect, it, vi } from "vitest";

const { usersDbMock, redirectMock } = vi.hoisted(() => ({
  usersDbMock: {
    userFindByEmail: vi.fn(),
    userCreate: vi.fn(),
  },
  redirectMock: vi.fn(),
}));

vi.mock("@/db/users", () => usersDbMock);
vi.mock("next/navigation", () => ({ redirect: redirectMock }));

import { registerUser } from "./actions";

const makeFormData = (overrides: Record<string, string> = {}) => {
  const fd = new FormData();
  fd.set("name", "新規ユーザー");
  fd.set("email", "new@example.com");
  fd.set("password", "password123");
  fd.set("repassword", "password123");
  for (const [k, v] of Object.entries(overrides)) {
    fd.set(k, v);
  }
  return fd;
};

beforeEach(() => {
  vi.clearAllMocks();
});

describe("registerUser の登録防線", () => {
  it("必須項目が空なら登録しない", async () => {
    await registerUser(makeFormData({ email: "   " }));
    await registerUser(makeFormData({ password: "" }));
    await registerUser(makeFormData({ name: "" }));

    expect(usersDbMock.userCreate).not.toHaveBeenCalled();
  });

  it("パスワード不一致なら登録しない", async () => {
    await registerUser(makeFormData({ repassword: "different" }));

    expect(usersDbMock.userCreate).not.toHaveBeenCalled();
  });

  it("既に登録済みのメールアドレスは重複作成しない", async () => {
    usersDbMock.userFindByEmail.mockResolvedValue({ id: "existing-1" });

    await registerUser(makeFormData());

    expect(usersDbMock.userCreate).not.toHaveBeenCalled();
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("フォームに role=ADMIN を混ぜても必ず USER として登録する", async () => {
    usersDbMock.userFindByEmail.mockResolvedValue(null);
    usersDbMock.userCreate.mockResolvedValue({ id: "new-1", role: "USER" });

    await registerUser(makeFormData({ role: "ADMIN" }));

    expect(usersDbMock.userCreate).toHaveBeenCalledWith({
      name: "新規ユーザー",
      email: "new@example.com",
      password: "password123",
      role: "USER",
    });
    expect(redirectMock).toHaveBeenCalledWith("/api/auth/signin");
  });
});
