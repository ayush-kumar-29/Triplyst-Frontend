import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth/AuthContext";
import { useAxios } from "../utils/api/axiosClient";

export default function Header({ children }) {
  const navigate = useNavigate();
  const { firstName, clearAccessToken } = useContext(AuthContext);

  const restClient = useAxios();
  
  async function logout() {
    return restClient.post(`/auth/logout`);
  }

  async function logoutUser() {
    await logout();
    clearAccessToken();
    navigate("/login");
  }

  return (
    <>
      <header className="w-full flex items-center justify-between p-4 border-b bg-base-100">
        <h1 className="text-3xl font-bold" onClick={() => navigate("/home")}>
          Triplyst
        </h1>

        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full bg-base-300 items-center justify-center flex">
              {firstName[0]}
            </div>
          </label>

          <ul
            tabIndex={0}
            className="dropdown-content mt-3 z-[999] p-2 menu shadow-lg bg-base-100 rounded-xl w-48"
          >
            <li>
              <a
                className="flex items-center gap-3 hover:bg-base-200 rounded-lg px-3 py-2"
                onClick={() => navigate("/profile")}
              >
                <span className="text-base">👤</span>
                <span>Profile</span>
              </a>
            </li>

            <div className="my-1 border-t border-base-300"></div>

            <li>
              <a
                className="flex items-center gap-3 hover:bg-base-200 rounded-lg px-3 py-2"
                onClick={() => logoutUser()}
              >
                <span className="text-base">🚪</span>
                <span>Logout</span>
              </a>
            </li>
          </ul>
        </div>
      </header>
      {children}
    </>
  );
}
