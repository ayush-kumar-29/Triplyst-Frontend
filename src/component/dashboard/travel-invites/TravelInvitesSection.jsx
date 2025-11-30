import { useEffect, useState } from "react";
import { useAxios } from "../../../utils/api/axiosClient";
import { useNavigate } from "react-router-dom";

export default function TravelInvitesSection() {
  const [invitesList, setInvitesList] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const restClient = useAxios();
  const navigate = useNavigate();

  async function acceptRequest(inviteId) {
    await restClient.patch(`/users/travel-plan-invites/${inviteId}/accept`);
    setRefresh((prev) => prev + 1);
  }

  async function declineRequest(inviteId) {
    await restClient.patch(`/users/travel-plan-invites/${inviteId}/decline`);
    setRefresh((prev) => prev + 1);
  }

  useEffect(() => {
    async function loadData() {
      const response = await restClient.get("/users/travel-plan-invites");
      setInvitesList(response.data.data);
    }
    loadData();
  }, [refresh]);

  return (
    <>
    {invitesList.length === 0 && (
          <div className="text-xl opacity-70 flex-1 text-center ">
            <span>{`No Travel Invites found.`}</span>
          </div>
        )}
      {invitesList.map((invite) => (
        <div className="shadow-lg bg-base-100 p-5 rounded-xl flex justify-between items-stretch">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">{invite.travelPlan?.planName}</h3>

            <div className="flex items-center gap-4 text-sm opacity-70 mt-1">
              <div className="flex items-center gap-1">
                <span>📅</span>
                <span>Mar 15, 2025</span>
              </div>

              <div className="flex items-center gap-1">
                <span>⏳</span>
                <span>4 days</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm opacity-70">
              <span>👥</span>
              <span>5 travellers</span>
            </div>

            <p className="text-sm opacity-80">
              Invited by{" "}
              <span className="font-medium">{`${invite.sender.firstName} ${invite.sender.lastName}`}</span>
            </p>
          </div>

          <div className="flex flex-col justify-center items-end gap-2">
            <button
              className="btn btn-sm btn-success btn-outline w-24 flex items-center gap-1"
              onClick={() => acceptRequest(invite._id)}
            >
              <span>Accept</span>
            </button>

            <button
              className="btn btn-sm btn-error btn-outline w-24 flex items-center gap-1"
              onClick={() => declineRequest(invite._id)}
            >
              <span>Reject</span>
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
