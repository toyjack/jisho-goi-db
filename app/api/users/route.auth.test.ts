// /api/users エンドポイントの認証・認可およびパスワード非露出を保証する契約テスト。
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { getToken, prismaMock } = vi.hoisted(() => ({
  getToken: vi.fn(),
  prismaMock: {
    user: {
      findMany: vi.fn(),
    },
  },
}));

vi.mock("next-auth/jwt", () => ({ getToken }));
vi.mock("@/lib/prisma", () => ({ prisma: prismaMock }));

import { GET } from "./route";

const makeRequest = () => new NextRequest("http://127.0.0.1:3000/api/users");

beforeEach(() => {
  vi.clearAllMocks();
});

describe("GET /api/users の権限チェック", () => {
  it("未ログインは 401 を返し DB を参照しない", async () => {
    getToken.mockResolvedValue(null);

    const res = await GET(makeRequest());
    expect(res.status).toBe(401);
    expect(prismaMock.user.findMany).not.toHaveBeenCalled();
  });

  it.each(["USER", "ADVANCED_USER", undefined])(
    "ADMIN 以外 (%s) は 403 を返し DB を参照しない",
    async (role) => {
      getToken.mockResolvedValue({ sub: "u1", role });

      const res = await GET(makeRequest());
      expect(res.status).toBe(403);
      expect(prismaMock.user.findMany).not.toHaveBeenCalled();
    }
  );

  it("ADMIN は 200 を返し password ハッシュを含めない", async () => {
    getToken.mockResolvedValue({ sub: "admin-1", role: "ADMIN" });
    prismaMock.user.findMany.mockResolvedValue([
      {
        id: "u1",
        name: "山田太郎",
        email: "yamada@example.com",
        role: "USER",
        password: "$2b$10$secretHashedPassword",
      },
    ]);

    const res = await GET(makeRequest());
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual([
      {
        id: "u1",
        name: "山田太郎",
        email: "yamada@example.com",
        role: "USER",
      },
    ]);
    expect(body[0]).not.toHaveProperty("password");
  });
});
