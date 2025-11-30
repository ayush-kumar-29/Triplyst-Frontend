import { useState } from "react";
import TravelPlanSection from "../component/dashboard/my-trips/TravelPlanSection";
import TravelInvitesSection from "../component/dashboard/travel-invites/TravelInvitesSection";
import FriendRequestsSection from "../component/dashboard/friend-requests/FriendRequestsSection";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("trips");

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="px-4 border-b flex pt-2">
        <div className="flex w-full justify-between">
          <button
            className={`tab tab-lg border-b-2 w-full text-center pb-2 text-xl ${
              activeTab === "trips"
                ? "border-primary text-primary font-semibold"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
            onClick={() => setActiveTab("trips")}
          >
            My Trips
          </button>

          <button
            className={`tab tab-lg border-b-2 w-full text-center pb-2 text-xl ${
              activeTab === "invites"
                ? "border-primary text-primary font-semibold"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
            onClick={() => setActiveTab("invites")}
          >
            Travel Invites
          </button>

          <button
            className={`tab tab-lg border-b-2 w-full text-center pb-2 text-xl ${
              activeTab === "friends"
                ? "border-primary text-primary font-semibold"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
            onClick={() => setActiveTab("friends")}
          >
            Friends
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 min-h-0">
        {activeTab === "trips" && <TravelPlanSection />}

        {activeTab === "invites" && <TravelInvitesSection />}

        {activeTab === "friends" && <FriendRequestsSection />}
      </div>
    </div>
  );
}
