// import { useAxios } from "./axiosClient";
// const restClient = useAxios();

//  async function uploadOneAttachment(travelPlanId, file) {
//   const formData = new FormData();
//   formData.append("file", file);
//   return restClient.post(`/travel-plans/${travelPlanId}/attachments/upload`, formData, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });
// }

// async function deleteOneAttachment(travelPlanId, attachmentId) {
//   return restClient.patch(`/travel-plans/${travelPlanId}/attachments/${attachmentId}`);
// }

// async function downloadOneAttachment(travelPlanId, attachmentId) {
//   return restClient.get(`/travel-plans/${travelPlanId}/attachments/download/${attachmentId}`, {
//     responseType: "blob",
//   });
// }
