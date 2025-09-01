import axios from "./axiosInstance";

// export const getAllBuses = async () => {
//   const response = await axios.get("/Bus");
//   return response.data;
// };

export const getAllBuses = async (pagination) => {
  const response = await axios.get("/Bus", { params: pagination });
  return response.data;
};


export const getBusById = async (id) => {
  const response = await axios.get(`/Bus/${id}`);
  return response.data;
};

export const addBus = async (busData) => {
  const response = await axios.post("/Bus", busData);
  return response.data;
};

export const updateBus = async (id, busData) => {
  const response = await axios.put(`/Bus/${id}`, busData);
  return response.data;
};

export const deleteBus = async (id) => {
  const response = await axios.delete(`/Bus/${id}`);
  return response.data;
};