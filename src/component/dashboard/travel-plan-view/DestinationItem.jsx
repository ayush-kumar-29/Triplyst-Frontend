import { useEffect, useRef, useState } from "react";
import AttachmentItem from "./AttachmentItem";
import formatDate from "../../../utils/formatDate";

export default function DestinationItem({ destination, updateDestination, deleteDestination }) {
  const allModesOfTravel = ["Airplane", "Train", "Bus", "Taxi", "Others"];
  const [editMode, setEditMode] = useState(destination?.editMode || false);
  const [fromLocation, setFromLocation] = useState(destination.fromLocation);
  const [toLocation, setToLocation] = useState(destination.toLocation);
  const [dateOfTravel, setDateOfTravel] = useState(destination.dateOfTravel.substring(0, 10));
  const [modeOfTransport, setModeOfTransport] = useState(destination.modeOfTransport);
  const fileUploadRef = useRef();

  useEffect(() => {
    setFromLocation(destination.fromLocation);
    setToLocation(destination.toLocation);
    setDateOfTravel(destination.dateOfTravel.substring(0, 10));
    setModeOfTransport(destination.modeOfTransport);
  }, [destination]);

  function onUploadClicked() {
    fileUploadRef.current.click();
  }

  function onCancelClicked() {
    setEditMode(false);
    setFromLocation(destination.fromLocation);
    setToLocation(destination.toLocation);
    setDateOfTravel(destination.dateOfTravel.substring(0, 10));
    setModeOfTransport(destination.modeOfTransport);
  }

  function onSaveClicked() {
    updateDestination({ fromLocation, toLocation, dateOfTravel, modeOfTransport }, destination._id);
    setEditMode(false);
  }

  function onDeleteClicked() {
    deleteDestination(destination._id);
  }

  return (
    <div className="bg-base-100 border border-base-200 p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-start">
        <div className="flex">
          {editMode ? (
            <>
              <input
                type="text"
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                className="input input-sm input-bordered w-32"
              />
              <h3 className="font-semibold text-xl">&nbsp;{"→"}&nbsp;</h3>
              <input
                type="text"
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
                className="input input-sm input-bordered w-32"
              />
            </>
          ) : (
            <>
              <h3 className="font-semibold text-xl">{fromLocation}</h3>
              <h3 className="font-semibold text-xl">&nbsp;{"→"}&nbsp;</h3>
              <h3 className="font-semibold text-xl">{toLocation}</h3>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!editMode && (
            <button
              className="btn btn-xs btn-ghost text-blue-400 px-2 btn-outline"
              onClick={() => setEditMode(true)}
            >
              Edit
            </button>
          )}
          {!editMode && (
            <button
              className="btn btn-xs btn-error btn-ghost px-2 btn-outline"
              onClick={() => onDeleteClicked()}
            >
              Delete
            </button>
          )}

          {editMode && (
            <button className="btn btn-xs btn-primary px-3" onClick={() => onSaveClicked()}>
              Save
            </button>
          )}

          {editMode && (
            <button className="btn btn-xs btn-outline px-3" onClick={() => onCancelClicked()}>
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <p className="text-sm">
          <span className="opacity-70">Date of Travel:&nbsp;&nbsp;</span>
          {editMode ? (
            <>
              <input
                type="date"
                value={dateOfTravel}
                onChange={(e) => {
                  setDateOfTravel(e.target.value);
                }}
                className="input input-sm input-bordered w-33"
              />
            </>
          ) : (
            <>
              <span className="font-medium">{formatDate(dateOfTravel)}</span>
            </>
          )}
        </p>

        <div className="flex items-center gap-3 text-sm">
          <span className="opacity-70">Mode of Travel:</span>
          <select
            className="select select-sm select-bordered w-32"
            value={modeOfTransport}
            onChange={(e) => setModeOfTransport(e.target.value)}
            disabled={!editMode}
          >
            {allModesOfTravel.map((mot) => (
              <option value={mot} key={mot}>
                {mot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* <div className="mt-6">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-semibold text-lg">Attachments</h4>

          <button className="btn btn-xs btn-accent" onClick={() => onUploadClicked()}>
            Upload
          </button>
          <input type="file" className="hidden" ref={fileUploadRef} />
        </div>

        <div className="flex overflow-x-auto gap-4 pb-1">
          {destination.destinationAttachements.map((attachment) => (
            <AttachmentItem attachment={attachment} key={attachment._id} />
          ))}
        </div>
      </div> */}
    </div>
  );
}
