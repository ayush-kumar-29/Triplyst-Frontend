import { useRef } from "react";
import AttachmentItem from "./AttachmentItem";

export default function AttachmentsSection({ attachments, uploadAttachment, deleteAttachment, downloadAttachment }) {
  const fileUploadRef = useRef();

  function onUploadClicked() {
    fileUploadRef.current.click();
  }

  const onFileSelected = (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadAttachment(file);
    }
  };

  return (
    <div className="card bg-base-100 p-6 rounded-xl shadow-md border border-base-200">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-semibold">Attachments</h2>

        <button type="file" className="btn btn-sm btn-primary" onClick={() => onUploadClicked()}>
          Upload
        </button>
        <input
          type="file"
          className="hidden"
          ref={fileUploadRef}
          onChange={(e) => onFileSelected(e)}
        />
      </div>

      <div className="flex overflow-x-auto gap-4 pb-1">
        {attachments.map((attachment) => (
          <AttachmentItem
            attachment={attachment}
            key={attachment._id}
            deleteAttachment={deleteAttachment}
            downloadAttachment={downloadAttachment}
          />
        ))}
      </div>
    </div>
  );
}
