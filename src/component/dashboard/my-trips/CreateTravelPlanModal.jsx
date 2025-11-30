import { useState } from "react";

export default function CreateTravelPlanModal({ open, onClose, onCreate }) {
  const [planName, setPlanName] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 backdrop-blur-sm bg-opacity-400"
        onClick={onClose}
      />

      <div className="relativerounded-lg shadow-lg p-6 w-full max-w-md z-10">
        <h3 className="text-lg font-semibold mb-4">Create Plan</h3>

        <input
          type="text"
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          className="input input-bordered w-full"
          placeholder="Enter plan name"
        />

        <div className="flex justify-end gap-2 mt-4">
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            Cancel
          </button>

          <button
            className="btn btn-primary btn-sm"
            onClick={() => onCreate(planName)}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
