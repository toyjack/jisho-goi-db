import { prisma } from "@/lib/prisma";
import { User } from "@prisma/client";
import { hash } from "bcrypt";

export async function userFindMany() {
  const allUsers = await prisma.user.findMany();
  return allUsers;
}

export async function userFindOne(id: string) {
  const result = await prisma.user.findUnique({
    where: { id },
  });
  return result;
}

export async function userFindByEmail(email: string) {
  const result = await prisma.user.findFirst({
    where: { email },
  });
  return result;
}

export async function userDeleteById(id: string) {
  const result = await prisma.user.delete({
    where: { id },
  });
  return result;
}

export async function userCreate(data: Partial<User>) {
  const name = data.name;
  const email = data.email as string;
  const hashedPwd = await hash(data.password as string, 10);
  const role = data.role ?? "USER";
  const createdAt = new Date();

  const result = await prisma.user.create({
    data: {
      id: crypto.randomUUID(),
      name,
      email,
      password: hashedPwd,
      role,
      createdAt: createdAt.toISOString(),
    },
  });
  return result;
}

export async function userUpdate(userId: string, data: Partial<User>) {
  const user = await userFindOne(userId);
  if (!user) throw new Error("User not found");
  const updateData: Partial<User> = { ...data };
  if (updateData.password) {
    updateData.password = await hash(updateData.password, 10);
  } else {
    // 空文字のパスワードで既存のハッシュを上書きしない
    delete updateData.password;
  }
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: updateData,
  });
  return updatedUser;
}