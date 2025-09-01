import axios from "./axiosInstance";

export const processPayment = async (data) => {
  const response = await axios.post("/Payment/process_Payment", data);
  return response.data;
};

export const getAllPayments = async () => {
  const response = await axios.get("/Payment/Get_allpayments");
  return response.data;
};


export const getPaymentByBookingId = async (bookingId) => {
  const response = await axios.get(`/Payment/GetPaymentByBookingId/${bookingId}`);

  return response.data;
};

const api = axios.create({
  baseURL: "http://localhost:5092/api",
});

export const getPaymentsByUser = async (userId, pageNumber, pageSize) => {
  return api.get(`/Payment/GetPaymentsby_userId/${userId}`, {
    params: {
      "pagenation.PageNumber": pageNumber,
      "pagenation.PageSize": pageSize,
    },
  });
};
