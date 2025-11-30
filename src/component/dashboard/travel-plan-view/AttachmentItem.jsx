export default function AttachmentItem({ attachment, deleteAttachment, downloadAttachment }) {
  function onDeleteClicked() {
    deleteAttachment(attachment["_id"]);
  }

  return (
    <div className="min-w-[160px] bg-base-100 border border-base-200 rounded-lg p-4 shadow-sm flex flex-col">
      {/* File Name */}
      <div className="font-medium text-sm truncate">{attachment.originalName}</div>

      {/* Actions */}
      <div className="flex justify-between mt-3">
        <button className="btn btn-xs btn-outline text-blue-400 px-2" onClick={() => downloadAttachment(attachment["_id"], attachment.originalName)}>Download</button>

        <button className="btn btn-xs btn-error btn-outline px-2" onClick={() => onDeleteClicked()}>
          Delete
        </button>
      </div>
    </div>
  );
}
