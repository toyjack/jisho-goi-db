import { createAdminUser } from "../actions";

const ROLE_LIST = ["USER", "ADVANCED_USER", "ADMIN"] as const;

async function UserAddPage() {
  return (
    <div className="p-4 m-4">
      <h1 className="text-3xl font-bold">ユーザーの追加</h1>
      <div>
        <form action={createAdminUser} className="flex flex-col gap-2">
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              name="name"
              type="text"
              className="input input-bordered bg-base-300 text-base-content w-full max-w-xs"
            />
          </div>

          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              name="email"
              type="email"
              required
              className="input input-bordered bg-base-300 text-base-content w-full max-w-xs"
            />
          </div>

          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text">Role</span>
            </label>
            <select
              name="role"
              defaultValue="USER"
              className="select select-bordered w-full max-w-xs bg-base-300 text-base-content"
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
              <span className="label-text">Password</span>
            </label>
            <input
              name="password"
              type="password"
              required
              className="input input-bordered bg-base-300 text-base-content w-full max-w-xs"
            />
          </div>

          <input type="submit" value="登録" className="btn btn-primary max-w-xs" />
        </form>
      </div>
    </div>
  );
}

export default UserAddPage;
