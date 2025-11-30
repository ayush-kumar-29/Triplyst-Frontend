import { useState } from "react";
import Toast from "../../Toast";

export default function TravelPlanHeader({
  planName,
  planStatus,
  isPlanUpdated,
  changePlanStatus,
  reloadTravelPlan,
}) {
  const allStatus = ["Planning", "Upcoming", "Completed", "Cancelled"];

  return (
    <>
      <div className="card w-full p-6 bg-base-100 shadow-md rounded-xl border border-base-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">{planName}</h1>

            {isPlanUpdated && (
              <p className="text-sm opacity-70 mt-4 text-primary">All changes synced.</p>
            )}
            {!isPlanUpdated && (
              <p className="text-sm opacity-70 mt-4 text-warning">New updates available.</p>
            )}
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <button
                disabled={isPlanUpdated}
                className="btn btn-sm btn-primary"
                onClick={() => reloadTravelPlan()}
              >
              Refresh
              </button>

              <select
                className="select select-sm select-bordered w-25"
                value={planStatus}
                onChange={(e) => changePlanStatus(e.target.value)}
              >
                {allStatus.map((status) => (
                  <option value={status} key={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* TODO: Write the leave travel plan logic. */}
            {/* <button className="btn btn-xs btn-error btn-outline">Leave Travel Plan</button> */}
          </div>
        </div>
      </div>
    </>
  );
}
