export default function InviteTravellersModal({ open, onClose, friendList, onInvite }) { 
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative rounded-lg shadow-lg p-6 w-full max-w-lg z-10 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Invite Travellers</h3>
          <button className="btn btn-sm btn-ghost" onClick={onClose}>
            Cancel
          </button>
        </div>

        <div>
          {friendList.map((friend) => (
            <div key={friend._id} className="space-y-4 mb-6">
              <div className="shadow bg-base-100 p-4 rounded-xl flex items-center justify-between border border-base-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-neutral text-neutral-content flex items-center justify-center">
                    <span className="text-xl">{friend.firstName[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">
                      {friend.firstName} {friend.lastName}
                    </p>
                    <p className="text-sm opacity-70">@{friend.userName}</p>
                  </div>
                </div>

                <button
                  className="btn btn-sm btn-outline"
                  onClick={() => onInvite(friend._id)}
                >
                  Invite
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
