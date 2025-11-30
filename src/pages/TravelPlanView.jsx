import TravelPlanHeader from "../component/dashboard/travel-plan-view/TravelPlanHeader";
import TravellersSection from "../component/dashboard/travel-plan-view/TravellersSection";
import DestinationSection from "../component/dashboard/travel-plan-view/DestinationsSection";
import AttachmentsSection from "../component/dashboard/travel-plan-view/AttachmentsSection";
import FullPageLoader from "../component/FullPageLoader";
import { useEffect, useState } from "react";
// import { getOneTravelPlan, updatePlanStatus } from "../utils/api/travelPlanHelper";
import Toast from "../component/Toast";
import { useAxios } from "../utils/api/axiosClient";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import REACT_APP_BACKEND_BASE_URL from "../utils/constants";

export default function TravelPlanView() {
  const { planId } = useParams();
  const [showLoader, setShowLoader] = useState(true);
  const [travelPlan, setTravelPlan] = useState();
  const [destinations, setDestinations] = useState();
  const [attachments, setAttachments] = useState();
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState(false);
  const [isPlanUpdated, setIsPlanUpdated] = useState(true);
  const [friendList, setFriendList] = useState([]);
  const [refreshPage, setRefreshPage] = useState(0);
  const restClient = useAxios();

  async function getOneTravelPlan(travelPlanId) {
    return restClient.get(`/travel-plans/${travelPlanId}`);
  }

  async function updatePlanStatus(travelPlanId, planStatus) {
    return restClient.patch(`/travel-plans/${travelPlanId}`, { planStatus });
  }

  async function getAllDestinations(travelPlanId) {
    return restClient.get(`/travel-plans/${travelPlanId}/destinations`);
  }

  async function updateOneDestinaton(travelPlanId, destinationId, destination) {
    return restClient.patch(
      `/travel-plans/${travelPlanId}/destinations/${destinationId}`,
      destination
    );
  }

  async function addOneDestination(travelPlanId) {
    const destination = {
      fromLocation: "From",
      toLocation: "To",
      dateOfTravel: new Date(),
      modeOfTransport: "Airplane",
    };

    return restClient.post(`/travel-plans/${travelPlanId}/destinations`, destination);
  }

  async function deleteOneDestination(travelPlanId, destinationId) {
    return restClient.delete(`/travel-plans/${travelPlanId}/destinations/${destinationId}`);
  }

  async function uploadOneAttachment(travelPlanId, file) {
    const formData = new FormData();
    formData.append("file", file);
    return restClient.post(`/travel-plans/${travelPlanId}/attachments/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  async function deleteOneAttachment(travelPlanId, attachmentId) {
    return restClient.patch(`/travel-plans/${travelPlanId}/attachments/${attachmentId}`);
  }

  async function downloadOneAttachment(travelPlanId, attachmentId) {
    return restClient.get(`/travel-plans/${travelPlanId}/attachments/download/${attachmentId}`, {
      responseType: "blob",
    });
  }

  function showToastMessage(message, duration, type) {
    setShowToast(false);
    setToastConfig({ message, duration, type });
    setShowToast(true);
  }

  async function changePlanStatus(planStatus) {
    if (planStatus !== travelPlan.planStatus) {
      showToastMessage("Updating Status", 1500, "info");
      const planResponse = await updatePlanStatus(planId, planStatus);
      if (planResponse.data.success) {
        setTravelPlan(planResponse.data.data);
        setIsPlanUpdated(true);
        showToastMessage("Status Updated", 1500, "success");
      } else {
        showToastMessage("Status Update Failed", 2000, "error");
      }
    }
  }

  async function reloadTravelPlan() {
    showToastMessage("Reloading.", 1500, "info");
    setRefreshPage((prev) => prev + 1);
    setIsPlanUpdated(true);
  }

  async function updateDestination(destination, destinationId) {
    showToastMessage("Updating destination", 1500, "info");
    const destinationResponse = await updateOneDestinaton(planId, destinationId, destination);
    if (destinationResponse.data.success) {
      setDestinations(destinationResponse.data.data.destinations);
      showToastMessage("Destination Updated", 1500, "success");
    } else {
      showToastMessage("Destination Update Failed", 2000, "error");
    }
  }

  async function addDestination() {
    // addOneDestination;
    showToastMessage("Adding Destination", 1500, "info");
    const destinationResponse = await addOneDestination(planId);
    if (destinationResponse.data.success) {
      setDestinations(destinationResponse.data.data.destinations);
      setDestinations((prev) => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;

        updated[lastIndex] = {
          ...updated[lastIndex],
          editMode: true,
        };
        return updated;
      });
      showToastMessage("Destination Added", 1500, "success");
    } else {
      showToastMessage("Destination Add Failed", 2000, "error");
    }
  }

  async function deleteDestination(destinationId) {
    showToastMessage("Deleting Destination", 1500, "info");
    const destinationResponse = await deleteOneDestination(planId, destinationId);
    if (destinationResponse.data.success) {
      setDestinations(destinationResponse.data.data.destinations);
      showToastMessage("Destination Deleted", 1500, "success");
    } else {
      showToastMessage("Destination Delete Failed", 2000, "error");
    }
  }

  async function uploadAttachment(file) {
    try {
      showToastMessage("Uploading File", 2000, "info");
      const newAttachment = await uploadOneAttachment(planId, file);
      if (newAttachment.data.success) {
        setAttachments((prev) => [...prev, newAttachment.data.data]);
        showToastMessage("Uploaded", 2000, "success");
      } else {
        showToastMessage("Upload Failed", 2000, "error");
      }
    } catch {
      showToastMessage("Upload Failed", 2000, "error");
    }
  }

  async function deleteAttachment(attachmentId) {
    showToastMessage("Deleting Attachment", 1500, "info");
    const attachmentResponse = await deleteOneAttachment(planId, attachmentId);
    if (attachmentResponse.data.success) {
      setAttachments(attachmentResponse.data.data.planAttachements);
      showToastMessage("Attachment Deleted", 1500, "success");
    } else {
      showToastMessage("Attachment Delete Failed", 2000, "error");
    }
  }

  async function downloadAttachment(attachmentId, fileName) {
    showToastMessage("Downloading", 1500, "info");
    const response = await downloadOneAttachment(planId, attachmentId);
    const blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    showToastMessage("Attachment Downloaded", 1500, "success");
  }

  async function getAllFriendList() {
    return restClient.get(`/users/friends`);
  }

  async function inviteTraveller(travellerId) {
    await restClient.post(`/travel-plans/${planId}/invite`, { travellerId });
    showToastMessage("Invite Sent", 1500, "success");
  }

  useEffect(() => {
    const socket = io(REACT_APP_BACKEND_BASE_URL, {
      withCredentials: true,
    });

    socket.on("connect", () => {
      socket.emit("joinPlanRoom", planId);
    });

    socket.on("planUpdated", (data) => {
      setIsPlanUpdated(false);
    });

    return () => {
      socket.emit("leavePlanRoom", planId);
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    async function loadData() {
      const [planResponse, destinationResponse, friendListRes] = await Promise.all([
        getOneTravelPlan(planId),
        getAllDestinations(planId),
        getAllFriendList(),
      ]);
      setTravelPlan(planResponse.data.data);
      setDestinations(destinationResponse.data.data.destinations);
      setAttachments(planResponse.data.data.planAttachements);
      setFriendList(friendListRes.data.data.friendList);
      showToastMessage("Travel plan fetched.", 1500, "success");
      setShowLoader(false);
      // TODO: Add error page if any of the rest response has error.
    }
    loadData();
  }, [refreshPage]);

  if (showLoader) {
    return <FullPageLoader />;
  }

  return (
    <div className="trip-view w-full px-6 py-6 space-y-8">
      {showToast && (
        <Toast
          message={toastConfig.message}
          duration={toastConfig.duration}
          type={toastConfig.type}
          onClose={() => setShowToast(false)}
        />
      )}
      <TravelPlanHeader
        planName={travelPlan.planName}
        planStatus={travelPlan.planStatus}
        changePlanStatus={changePlanStatus}
        isPlanUpdated={isPlanUpdated}
        reloadTravelPlan={reloadTravelPlan}
      />

      <TravellersSection
        travellersList={travelPlan.travellers}
        friendList={friendList}
        inviteTraveller={inviteTraveller}
      />

      <DestinationSection
        destinationsList={destinations}
        updateDestination={updateDestination}
        addDestination={addDestination}
        deleteDestination={deleteDestination}
      />

      <AttachmentsSection
        attachments={attachments}
        uploadAttachment={uploadAttachment}
        deleteAttachment={deleteAttachment}
        downloadAttachment={downloadAttachment}
      />
    </div>
  );
}
