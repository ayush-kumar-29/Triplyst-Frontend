import { useContext, useEffect, useState } from "react";
// import { getOneUser, updateOneUser, getAllFriends, removeOneFriend } from "../utils/api/userHelper";
import sleep from "../utils/sleep";
import FullPageLoader from "../component/FullPageLoader";
import Toast from "../component/Toast";
import { AuthContext } from "../context/auth/AuthContext";
import { useAxios } from "../utils/api/axiosClient";

export default function UserProfile() {
  const { userId } = useContext(AuthContext);
  const [userDetails, setUserDetails] = useState();
  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState();
  const [editMode, setEditMode] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [friendList, setFriendList] = useState([]);
  const restClient = useAxios();
  
  async function getOneUser(userId) {
    return restClient.get(`/users/${userId}`);
  }
  
  async function updateOneUser(userDetails) {
    return restClient.patch(`/users`, userDetails);
  }
  
  async function getAllFriends() {
    return restClient.get(`/users/friends`);
  }
  
  async function removeOneFriend(friendId) {
    return restClient.patch(`/users/friends/${friendId}/remove`);
  }
  
  function showToastMessage(message, duration, type) {
    setShowToast(false);
    setToastConfig({ message, duration, type });
    setShowToast(true);
  }

  useEffect(() => {
    async function loadData() {
      const [userResponse, friendListRes] = await Promise.all([
        getOneUser(userId),
        getAllFriends(),
      ]);
      setFriendList(friendListRes.data.data?.friendList);
      setUserDetails(userResponse.data.data);
      setFirstName(userResponse.data.data.firstName);
      setLastName(userResponse.data.data.lastName);
      await sleep(500);
      showToastMessage("Travel plan fetched.", 1500, "success");
      setShowLoader(false);
    }
    loadData();
  }, [userId]);

  function onCancelClicked() {
    setEditMode(false);
    setFirstName(userDetails.firstName);
    setLastName(userDetails.lastName);
  }

  async function onSaveClicked() {
    showToastMessage("Updating Details", 1500, "info");
    try {
      const response = await updateOneUser({ firstName, lastName });
      if (response.data.success) {
        setFirstName(response.data.data.firstName);
        setLastName(response.data.data.lastName);
        showToastMessage("Updated", 1500, "success");
      } else {
        showToastMessage("Update Failed", 2000, "error");
      }
    } catch {
      showToastMessage("Update Failed", 2000, "error");
    }
  }

  async function onRemoveFriend(friendId) {
    await removeOneFriend(friendId);
    const friendListRes = await getAllFriends();
    setFriendList(friendListRes.data.data?.friendList);
  }

  if (showLoader) {
    return <FullPageLoader />;
  }

  return (
    <div className="h-screen w-full flex bg-base-200 overflow-hidden">
      {showToast && (
        <Toast
          message={toastConfig.message}
          duration={toastConfig.duration}
          type={toastConfig.type}
          onClose={() => setShowToast(false)}
        />
      )}
      <div className="w-3/5 h-full flex flex-col bg-base-100 shadow-md rounded-l-xl min-h-0">
        <div className="px-6 pt-6 pb-2 flex justify-center">
          <h1 className="text-2xl font-bold text-center">Your Profile</h1>
        </div>

        <div className="px-6 pb-4 flex justify-end items-center gap-2">
          {!editMode && (
            <button
              className="btn btn-sm btn-ghost text-blue-400 px-2 btn-outline"
              onClick={() => setEditMode(true)}
            >
              Edit
            </button>
          )}
          {editMode && (
            <button className="btn btn-sm btn-primary" onClick={() => onSaveClicked()}>
              Save
            </button>
          )}
          {editMode && (
            <button className="btn btn-sm btn-outline" onClick={() => onCancelClicked()}>
              Cancel
            </button>
          )}
        </div>

        <div className="p-6 pt-0 overflow-y-auto flex-1 min-h-0">
          <div className="flex justify-center mb-8">
            <div className="w-28 h-28 rounded-full bg-neutral text-neutral-content flex items-center justify-center text-3xl">
              {firstName[0] || ""}
            </div>
          </div>

          <div className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">First Name</span>
              </label>
              <input
                type="text"
                value={firstName}
                disabled={!editMode}
                className="input input-bordered w-full"
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Last Name</span>
              </label>
              <input
                type="text"
                value={lastName}
                disabled={!editMode}
                className="input input-bordered w-full"
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Email Address</span>
              </label>
              <input
                type="email"
                value={userDetails.emailId}
                disabled
                className="input input-bordered w-full"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">User Name</span>
              </label>
              <input
                type="text"
                value={userDetails.userName}
                disabled
                className="input input-bordered w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-2/5 h-full flex flex-col bg-base-100 shadow-md rounded-r-xl border-l border-base-200 min-h-0">
        <div className="p-6 pb-0">
          <h3 className="text-xl font-semibold text-center mb-6">Your Friends</h3>
        </div>

        <div className="p-6 pt-0 overflow-y-auto flex-1 min-h-0">
          {(!friendList || friendList.length === 0) && (
            <div className="text-xl opacity-70 flex-1 text-center ">
              <span>No users found</span>
            </div>
          )}
          {friendList.map((friend) => (
            <div
              key={friend["_id"]}
              className="mb-4 shadow-sm p-4 rounded-lg flex justify-between items-center border border-base-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-neutral text-neutral-content flex items-center justify-center text-lg">
                  {friend.firstName[0]}
                </div>
                <div>
                  <div className="font-semibold">{`${friend.firstName} ${friend.lastName}`}</div>
                  <div className="text-sm opacity-70">{`@${friend.userName}`}</div>
                </div>
              </div>

              <button className="btn btn-sm btn-error btn-outline" onClick={() => onRemoveFriend(friend['_id'])}>Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
