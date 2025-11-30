import TravellerItem from "./TravellerItem";
import InviteTravellersModal from "./InviteTravellersModal";
import { useState } from "react";
export default function TravellersSection({ travellersList, friendList, inviteTraveller }) {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      <InviteTravellersModal
        open={showModal}
        onClose={() => setShowModal(false)}
        friendList={friendList}
        onInvite={inviteTraveller}
      />
      <div className="card p-6 bg-base-100 rounded-xl shadow-md border border-base-200">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-semibold">Travellers</h2>
          <button className="btn btn-sm btn-primary" onClick={() => setShowModal(true)}>
            Invite Traveller
          </button>
        </div>

        <div className="flex overflow-x-auto gap-4 pb-2">
          {travellersList.map((traveller) => (
            <TravellerItem traveller={traveller} key={traveller.userId._id} />
          ))}
        </div>
      </div>
    </>
  );
}
