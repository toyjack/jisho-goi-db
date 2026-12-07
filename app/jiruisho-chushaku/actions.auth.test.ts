// 字類抄注釈の書き込み系 Server Action が ADMIN 以外を拒否することを保証する契約テスト。
// Server Action は UI を経由せず直接 POST で呼べるため、UI 側のボタン非表示だけでは不十分。
import { beforeEach, describe, expect, it, vi } from "vitest";

const { getServerSession, prismaMock } = vi.hoisted(() => ({
  getServerSession: vi.fn(),
  prismaMock: {
    jiruishoChushaku: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      upsert: vi.fn(),
    },
  },
}));

vi.mock("next-auth", () => ({ getServerSession }));
vi.mock("@/lib/nextauth-options", () => ({ authOptions: {} }));
vi.mock("@/lib/prisma", () => ({ prisma: prismaMock }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));

import { createItem, deleteItem, getAllItems, getItem, updateItem } from "./actions";
import { createJiruishoChushaku } from "./create/actions";
import { UnauthorizedError } from "@/lib/auth-guard";

const sessionFor = (role: string) => ({
  user: { id: "1", name: "t", email: "t@example.com", role },
  expires: "2999-01-01",
});

const formData = () => {
  const fd = new FormData();
  fd.set("jiurishoId", "123");
  fd.set("note", "注釈");
  return fd;
};

const writeActions = [
  {
    name: "createItem",
    call: () => createItem({ id: BigInt(1) } as any),
    prismaFn: prismaMock.jiruishoChushaku.create,
  },
  {
    name: "updateItem",
    call: () => updateItem(1, { annotation: "x" }),
    prismaFn: prismaMock.jiruishoChushaku.update,
  },
  {
    name: "deleteItem",
    call: () => deleteItem(1),
    prismaFn: prismaMock.jiruishoChushaku.delete,
  },
  {
    name: "createJiruishoChushaku",
    call: () => createJiruishoChushaku(formData()),
    prismaFn: prismaMock.jiruishoChushaku.upsert,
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

describe.each(writeActions)("$name の権限チェック", ({ call, prismaFn }) => {
  it.each(deniedSessions)("$label は拒否され DB に書き込まない", async ({ session }) => {
    getServerSession.mockResolvedValue(session);

    await expect(call()).rejects.toBeInstanceOf(UnauthorizedError);
    expect(prismaFn).not.toHaveBeenCalled();
  });

  it("ADMIN は DB に書き込める", async () => {
    getServerSession.mockResolvedValue(sessionFor("ADMIN"));

    await expect(call()).resolves.toBeUndefined();
    expect(prismaFn).toHaveBeenCalledTimes(1);
  });
});

const readActions = [
  {
    name: "getAllItems",
    call: () => getAllItems(),
    prismaFn: prismaMock.jiruishoChushaku.findMany,
  },
  {
    name: "getItem",
    call: () => getItem(1),
    prismaFn: prismaMock.jiruishoChushaku.findUnique,
  },
];

const readDeniedSessions = [
  { label: "未ログイン", session: null },
  { label: "USER", session: sessionFor("USER") },
  { label: "role なし", session: { user: {}, expires: "2999-01-01" } },
];

describe.each(readActions)("$name の閲覧権限チェック", ({ call, prismaFn }) => {
  it.each(readDeniedSessions)("$label は拒否され DB を参照しない", async ({ session }) => {
    getServerSession.mockResolvedValue(session);

    await expect(call()).rejects.toBeInstanceOf(UnauthorizedError);
    expect(prismaFn).not.toHaveBeenCalled();
  });

  it.each(["ADVANCED_USER", "ADMIN"])("%s は閲覧できる", async (role) => {
    getServerSession.mockResolvedValue(sessionFor(role));

    await call();
    expect(prismaFn).toHaveBeenCalledTimes(1);
  });
});
