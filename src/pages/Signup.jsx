import { useContext, useState } from "react";
// import { addNewUser } from "../utils/api/userHelper.js";
import Toast from "../component/Toast";
import { useNavigate } from "react-router-dom";
import { useAxios } from "../utils/api/axiosClient.js";
import { AuthContext } from "../context/auth/AuthContext.jsx";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState(false);
  const { saveAccessToken } = useContext(AuthContext);
  const navigate = useNavigate();

  const restClient = useAxios();

  async function addNewUser(userDetails) {
    return restClient.post(`/users/signup`, userDetails);
  }

  function showToastMessage(message, duration, type) {
    setShowToast(false);
    setToastConfig({ message, duration, type });
    setShowToast(true);
  }

  async function onSubmit() {
    showToastMessage("Updating Details", 1500, "info");
    try {
      const response = await addNewUser({ firstName, lastName, emailId, userName, password });
      if (response.data?.success) {
        saveAccessToken(response.data.data.accessToken, response.data.data.firstName, response.data.data['_id']);
        showToastMessage("Account Created", 1500, "success");
        navigate("/home");
      } else {
        showToastMessage("Account already exists", 2000, "error");
      }
    } catch {
      showToastMessage("Signup Failed", 2000, "error");
    }
  }

  return (
    <div className="w-full h-screen flex items-center justify-center p-8 bg-base-200">
      <div className="w-full max-w-max">
        <h1 className="text-5xl font-bold mb-10 text-center">Create Account</h1>
        <p className="text-center mb-6 text-2xl opacity-70">
          Join Triplyst and start planning your journeys ✈️
        </p>

        <div className="flex gap-4">
          <div className="form-control w-1/2 mb-3">
            <label className="label">
              <span className="label-text">First Name</span>
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>

          <div className="form-control w-1/2 mb-3">
            <label className="label">
              <span className="label-text">Last Name</span>
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>
        </div>

        <div className="form-control mb-3">
          <label className="label">
            <span className="label-text">Email Address</span>
          </label>
          <input
            type="email"
            className="input input-bordered w-full"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
          />
        </div>

        <div className="form-control mb-3">
          <label className="label">
            <span className="label-text">Username</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

        <div className="form-control mb-3">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input
            type="password"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* <div className="form-control mb-3">
            <label className="label">
              <span className="label-text">Profile Picture</span>
            </label>
            <input type="file" accept="image/*" className="file-input file-input-bordered w-full" />
          </div> */}

        <button className="btn btn-primary w-full mt-4" onClick={() => onSubmit()}>
          Sign Up
        </button>

        <div className="flex items-center gap-4 my-4">
          <div className="h-px w-full bg-base-300" />
          <span className="text-sm opacity-60">OR</span>
          <div className="h-px w-full bg-base-300" />
        </div>

        <button className="btn btn-outline w-full">Continue as Guest</button>

        <div className="text-center mt-4 text-sm">
          Already have an account?
          <a className="ml-1 link link-primary" onClick={() => navigate("/login")}>
            Log in
          </a>
        </div>
      </div>
    </div>
  );
}
