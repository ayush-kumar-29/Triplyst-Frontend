import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth/AuthContext";
import { useContext, useState } from "react";
import Toast from "../Toast";
import sleep from "../../utils/sleep";
import { useAxios } from "../../utils/api/axiosClient";

export default function LoginForm() {
  const navigate = useNavigate();
  const { saveAccessToken } = useContext(AuthContext);
  const [userNameOrEmail, setUserNameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState(false);

  const restClient = useAxios();
  
  async function login(userCredentials) {
    return restClient.post(`/auth/login`, userCredentials);
  }
  
  async function guestLogin() {
    return restClient.post(`/auth/login/guest`);
  }

  function showToastMessage(message, duration, type) {
    setShowToast(false);
    setToastConfig({ message, duration, type });
    setShowToast(true);
  }

  async function doLogin() {
    const authResponse = await login({ userNameOrEmail, password });
    if (authResponse.data?.success) {
      saveAccessToken(authResponse.data.data.accessToken, authResponse.data.data.firstName, authResponse.data.data['_id']);
      await sleep(1000);
      navigate("/home");
    } else {
      showToastMessage("Incorrect credentials.", 2000, "error");
    }
  }

  async function doGuestLogin(){
    const authResponse = await guestLogin();
    if (authResponse.data?.success) {
      saveAccessToken(authResponse.data.data.accessToken, authResponse.data.data.firstName, authResponse.data.data['_id']);
      navigate("/home");
    } else {
      showToastMessage("Incorrect credentials.", 2000, "error");
    }
  }

  return (
    <>
      {showToast && (
        <Toast
          message={toastConfig.message}
          duration={toastConfig.duration}
          type={toastConfig.type}
          onClose={() => setShowToast(false)}
        />
      )}
      <div className="w-full md:w-[37.5%] h-full flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <h1 className="text-5xl font-bold mb-10 text-center">Triplyst</h1>
          <p className="text-center mb-8 text-2xl opacity-70">Login to continue your journeys ✈️</p>

          <div className="space-y-6">
            <div className="">
              <label className="label">
                <span className="label-text">Email or Username</span>
              </label>
              <input
                type="text"
                placeholder="email@example.com / yourusername"
                className="input input-bordered w-full"
                value={userNameOrEmail}
                onChange={(e) => setUserNameOrEmail(e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="btn btn-primary w-full mt-4 mb-2" onClick={() => doLogin()}>
              Login
            </button>

            <div className="flex items-center gap-4 my-4">
              <div className="h-px w-full bg-base-300" />
              <span className="text-sm opacity-60">OR</span>
              <div className="h-px w-full bg-base-300" />
            </div>

            <button className="btn btn-outline w-full mt-2" onClick={() => doGuestLogin()}>Continue as Guest</button>

            <div className="text-center mt-4 text-sm">
              Don't have an account?
              <a className="ml-1 link link-primary" onClick={() => navigate("/signup")}>
                Sign up
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
