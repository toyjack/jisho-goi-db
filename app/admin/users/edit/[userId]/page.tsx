import { userFindOne } from "@/db/users";
import React from "react";
import { updateAdminUser } from "../../actions";

const ROLE_LIST = ["USER", "ADVANCED_USER", "ADMIN"] as const;

async function UserItemPage({ params }: { params: { userId: string } }) {
  const userId = params.userId;
  const user = await userFindOne(userId);
  if (!user) return <div>ユーザーが見つかりません</div>;

  const updateUserWithId = updateAdminUser.bind(null, userId);

  return (
    <div className="p-4 m-4">
      <h1 className="text-3xl font-bold">ユーザーの編集</h1>
      <div>
        <form action={updateUserWithId} className="flex flex-col gap-2">
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              name="name"
              type="text"
              className="input input-bordered bg-base-300 text-base-content w-full max-w-xs"
              defaultValue={user.name ?? ""}
            />
          </div>

          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              name="email"
              type="email"
              className="input input-bordered bg-base-300 text-base-content w-full max-w-xs"
              defaultValue={user.email ?? ""}
            />
          </div>

          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Role</span>
            </label>
            <select
              name="role"
              className="select select-bordered w-full max-w-xs bg-base-300 text-base-content"
              defaultValue={user.role ?? "USER"}
            >
              {ROLE_LIST.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">パスワード（変更時のみ入力）</span>
            </label>
            <input
              name="password"
              type="password"
              className="input input-bordered bg-base-300 text-base-content w-full max-w-xs"
            />
          </div>

          <input type="submit" value="更新" className="btn btn-primary max-w-xs" />
        </form>
      </div>
    </div>
  );
}

export default UserItemPage;