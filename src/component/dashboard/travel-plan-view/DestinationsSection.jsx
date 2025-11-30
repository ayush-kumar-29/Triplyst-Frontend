import DestinationItem from "./DestinationItem";

export default function DestinationSection({
  destinationsList,
  updateDestination,
  addDestination,
  deleteDestination,
}) {
  return (
    <div className="card bg-base-100 p-6 rounded-xl shadow-md border border-base-200">
      {/* Header row */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Destinations</h2>

        <button className="btn btn-sm btn-primary" onClick={() => addDestination()}>
          + Add Destination
        </button>
      </div>

      {/* Destination list */}
      <div className="space-y-6">
        {destinationsList.map((destination) => (
          <DestinationItem
            destination={destination}
            key={destination._id}
            updateDestination={updateDestination}
            deleteDestination={deleteDestination}
          />
        ))}
      </div>
    </div>
  );
}
