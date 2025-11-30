// import { useAxios } from "./axiosClient";
// const restClient = useAxios();

// async function getAllDestinations(travelPlanId) {
//   return restClient.get(`/travel-plans/${travelPlanId}/destinations`);
// }

// async function updateOneDestinaton(travelPlanId, destinationId, destination) {
//   return restClient.patch(
//     `/travel-plans/${travelPlanId}/destinations/${destinationId}`,
//     destination
//   );
// }

// async function addOneDestination(travelPlanId) {
//   const destination = {
//     fromLocation: "From",
//     toLocation: "To",
//     dateOfTravel: new Date(),
//     modeOfTransport: "Airplane",
//   };

//   return restClient.post(`/travel-plans/${travelPlanId}/destinations`, destination);
// }

// async function deleteOneDestination(travelPlanId, destinationId) {
//   return restClient.delete(`/travel-plans/${travelPlanId}/destinations/${destinationId}`);
// }
