export default function TravellerItem({ traveller }) {
  const allTravellerRoles = ["Traveller", "Planner", "Creator"];
  return (
    <div className="min-w-[150px] bg-base-100 border border-base-200 rounded-xl p-4 flex flex-col items-center shadow-sm">
      <div className="w-14 h-14 rounded-full bg-base-300 mb-3  text-neutral-content flex items-center justify-center">
        <span className="text-xl">{traveller.userId.firstName[0]}</span>
      </div>

      <div className="font-medium text-center">{`${traveller.userId.firstName} ${traveller.userId.lastName}`}</div>

      {/* <select className="select select-xs select-bordered w-full mt-2" value={traveller.role}> */}
      {/* TODO: Add change role action */}
      {/* {allTravellerRoles.map((role) => (
          <option value={role} key={role}>
            {role}
          </option>
        ))}
      </select> */}

      {/* TODO: Complete remove traveller action */}
      {/* <button className="btn btn-xs btn-error btn-outline mt-3 w-full">Remove</button> */}
    </div>
  );
}
