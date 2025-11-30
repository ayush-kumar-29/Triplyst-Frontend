import { useEffect, useState } from "react";
import { useAxios } from "../../../utils/api/axiosClient";
import formatDate from "../../../utils/formatDate";
import { useNavigate } from "react-router-dom";
import CreateTravelPlanModal from "./CreateTravelPlanModal";

export default function TravelPlanSection() {
  const [travelPlanList, setTravelPlanList] = useState([]);
  const [currentStatus, setCurrentStatus] = useState("Planning");
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const restClient = useAxios();
  const navigate = useNavigate();

  function openTravelPlan(planId) {
    navigate(`/travel-plans/${planId}`);
  }

  async function deletePlan(planId) {
    await restClient.delete(`/travel-plans/${planId}`);
    async function getAllTravelPlans(status) {
      return restClient.get(`/travel-plans/?status=${status}`);
    }
    async function loadData() {
      const response = await getAllTravelPlans(currentStatus);
      setTravelPlanList(response.data.data);
    }
    loadData();
  }

  async function createNewTravelPlan(planName) {
    const response = await restClient.post(`/travel-plans`, { planName });
    setOpenCreateModal(false);
    openTravelPlan(response.data.data._id);
  }

  useEffect(() => {
    async function getAllTravelPlans(status) {
      return restClient.get(`/travel-plans/?status=${status}`);
    }
    async function loadData() {
      const response = await getAllTravelPlans(currentStatus);
      setTravelPlanList(response.data.data);
    }
    loadData();
  }, [currentStatus]);

  const allStatus = ["Planning", "Upcoming", "Completed", "Cancelled"];
  return (
    <>
      <CreateTravelPlanModal
        open={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        onCreate={(planName) => createNewTravelPlan(planName)}
      />
      <div className="w-full space-y-6">
        <div className="flex justify-between items-center">
          <select
            className="select select-bordered w-40"
            onChange={(e) => setCurrentStatus(e.target.value)}
          >
            {allStatus.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={() => setOpenCreateModal(true)}>
            Create Trip
          </button>
        </div>
        {travelPlanList.length === 0 && (
          <div className="text-xl opacity-70 flex-1 text-center ">
            <span>{`No Travel Plans in '${currentStatus}' status found.`}</span>
          </div>
        )}
        {travelPlanList.map((travelPlan) => (
          <div className="shadow-lg bg-base-100 p-5 rounded-xl flex justify-between items-start">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">{travelPlan.planName}</h3>

              <div className="flex items-center gap-4 text-sm opacity-70 mt-1">
                <div className="flex items-center gap-1">
                  <span>📅</span>
                  <span>Jan 12, 2025</span>
                </div>

                <div className="flex items-center gap-1">
                  <span>⏳</span>
                  <span>5 days</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm opacity-70">
                <span>👥</span>
                <span>3 travellers</span>
              </div>

              <p className="text-xs opacity-60">{`Last updated: ${formatDate(
                travelPlan.updatedAt
              )}`}</p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="badge badge-primary badge-outline text-xs py-1 px-2">
                {travelPlan.planStatus}
              </span>

              <button
                className="btn btn-sm btn-ghost flex items-center gap-1"
                onClick={() => openTravelPlan(travelPlan._id)}
              >
                <span>👁️ View</span>
              </button>

              <button
                className="btn btn-sm btn-ghost flex items-center gap-1"
                onClick={() => deletePlan(travelPlan._id)}
              >
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
