import { userFindOne } from "@/db/users";
import React from "react";
import { deleteAdminUser } from "../../actions";

async function UserItemPage({ params }: { params: { userId: string } }) {
  const userId = params.userId;
  const user = await userFindOne(userId);

  return (
    <div>
      <h1>このユーザーを削除しますか</h1>
      <div>
        <table className="table">
          <tbody>
            <tr>
              <th>ID</th>
              <td>{user?.id}</td>
            </tr>
            <tr>
              <th>Name</th>
              <td>{user?.name}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{user?.email}</td>
            </tr>
            <tr>
              <th>Role</th>
              <td>{user?.role}</td>
            </tr>
            <tr>
              <th>Created At</th>
              <td>{String(user?.createdAt)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
        <form action={deleteAdminUser}>
          <input type="hidden" name="userId" value={user?.id ?? ""} id="userId" />
          <input type="submit" value="はい、削除します！" className="btn btn-error" />
        </form>
      </div>
    </div>
  );
}

export default UserItemPage;