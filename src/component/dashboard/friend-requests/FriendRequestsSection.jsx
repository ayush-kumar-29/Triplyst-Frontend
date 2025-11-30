import { useContext, useEffect, useState } from "react";
// import { searchUsers } from "../../../utils/api/userHelper";
import Toast from "../../Toast";
import { AuthContext } from "../../../context/auth/AuthContext";
import { useAxios } from "../../../utils/api/axiosClient";

export default function FriendRequestsSection() {
  const [userList, setUserList] = useState([]);
  const [friendRequestList, setFriendRequestList] = useState([]);
  const [searchString, setSearchString] = useState();
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState(false);
  const { userId } = useContext(AuthContext);
  const restClient = useAxios();

  async function searchUsers(searchString) {
    return restClient.get(`/users/search/?searchString=${searchString}`);
  }

  function showToastMessage(message, duration, type) {
    setShowToast(false);
    setToastConfig({ message, duration, type });
    setShowToast(true);
  }

  async function sendFriendRequest(friendId) {
    return restClient.post(`/users/friends/${friendId}`);
  }

  async function getAllFriendRequests() {
    return restClient.get(`/users/friend-requests`);
  }

  async function acceptFriendRequest(requestId) {
    return restClient.patch(`/users/friend-requests/${requestId}/accept`);
  }

  async function declineFriendRequest(requestId) {
    return restClient.patch(`/users/friend-requests/${requestId}/decline`);
  }

  async function acceptRequest(requestId) {
    await acceptFriendRequest(requestId);
    const response = await getAllFriendRequests();
    setFriendRequestList(response.data.data);
  }

  async function declineRequest(requestId) {
    await declineFriendRequest(requestId);
    const response = await getAllFriendRequests();
    setFriendRequestList(response.data.data);
  }

  useEffect(() => {
    async function loadFriendRequests() {
      const response = await getAllFriendRequests();
      setFriendRequestList(response.data.data);
    }
    loadFriendRequests();
  }, []);

  async function getUserList(searchString) {
    if (searchString.length > 0) {
      const response = await searchUsers(searchString);
      setUserList(response.data.data);
    } else {
      setUserList([]);
    }
  }

  async function sendRequest(friendId) {
    await sendFriendRequest(friendId);
    showToastMessage("Invite Sent", 1500, "success");
  }

  return (
    <div className="h-full w-full flex bg-base-200 overflow-hidden">
      {showToast && (
        <Toast
          message={toastConfig.message}
          duration={toastConfig.duration}
          type={toastConfig.type}
          onClose={() => setShowToast(false)}
        />
      )}
      <div className="w-1/2 h-full flex flex-col bg-base-100 shadow-md rounded-l-xl min-h-0">
        <div className="p-6 pb-0">
          <div className="mb-6">
            <input
              className="input input-bordered w-full"
              placeholder="Search users..."
              value={searchString}
              onChange={(e) => getUserList(e.target.value)}
            />
          </div>
        </div>

        {userList.length === 0 && (
          <div className="text-xl opacity-70 flex-1 text-center ">
            <span>No users found</span>
          </div>
        )}
        <div className="p-6 pt-0 overflow-y-auto flex-1 min-h-0">
          {userList.map((user) => (
            <div key={user._id} className="space-y-4 mb-6">
              <div className="shadow bg-base-100 p-4 rounded-xl flex items-center justify-between border border-base-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-neutral text-neutral-content flex items-center justify-center">
                    <span className="text-xl">{user.firstName[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{`${user.firstName} ${user.lastName}`}</p>
                    <p className="text-sm opacity-70">{`@${user.userName}`}</p>
                  </div>
                </div>
                <button className="btn btn-sm btn-outline" onClick={() => sendRequest(user._id)}>
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-1/2 h-full flex flex-col bg-base-100 shadow-md rounded-r-xl border-l border-base-200 min-h-0">
        <div className="p-6 pb-0">
          <h3 className="text-xl font-semibold text-center mb-6">Friend Requests</h3>
        </div>

        {friendRequestList.length === 0 && (
          <div className="text-xl opacity-70 flex-1 text-center ">
            <span>No Pending Requests</span>
          </div>
        )}

        <div className="p-6 pt-0 overflow-y-auto flex-1 min-h-0">
          {friendRequestList.map((request) => (
            <div
              key={request.sender["_id"]}
              className="mb-4 shadow-sm p-3 rounded-lg flex justify-between items-center border border-base-200"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-neutral text-neutral-content flex items-center justify-center">
                  <span className="text-xl">{request.sender.firstName[0]}</span>
                </div>
                <div>
                  <div className="font-semibold">{`${request.sender.firstName} ${request.sender.lastName}`}</div>
                  <div className="text-sm opacity-70">{`@${request.sender.userName}`}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="btn btn-sm btn-success btn-outline"
                  onClick={() => acceptRequest(request["_id"])}
                >
                  Accept
                </button>
                <button
                  className="btn btn-sm btn-error btn-outline"
                  onClick={() => declineRequest(request["_id"])}
                >
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
