// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { bookTicket } from "../services/bookingService";
// import { toast } from "react-toastify";

// export default function BookTicket() {
//   const { routeId } = useParams();
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const [selectedSeatNumbers, setSelectedSeatNumbers] = useState([]);

//   useEffect(() => {
//     if (!state || !state.selectedSeatNumbers || state.selectedSeatNumbers.length === 0) {
//       toast.warning("No seats selected. Redirecting...");
//       navigate(`/viewseats/${routeId}`);
//     } else {
//       setSelectedSeatNumbers(state.selectedSeatNumbers);
//     }
//   }, [state, routeId, navigate]);

//   const handleConfirmBooking = async () => {
//     const userId = localStorage.getItem("userId");
//     const payload = {
//       userId: parseInt(userId),
//       routeId: parseInt(routeId),
//       seatNumbers: selectedSeatNumbers,
//     };

//     try {
//       await bookTicket(payload);
//       toast.success("Booking confirmed!");
//       navigate("/");
//     } catch (err) {
//       console.error(err);
//       toast.error("Booking failed. Try again.");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h3>Confirm Your Booking</h3>
//       <p>Seats Selected: {selectedSeatNumbers.join(", ")}</p>
//       <button className="btn btn-success" onClick={handleConfirmBooking}>
//         Confirm Booking
//       </button>
//     </div>
//   );
// }

// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { bookTicket } from "../services/bookingService";
// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";

// export default function BookTicket() {
//   const { routeId } = useParams();
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const [selectedSeatNumbers, setSelectedSeatNumbers] = useState([]);

//   useEffect(() => {
//     if (!state || !state.selectedSeatNumbers || state.selectedSeatNumbers.length === 0) {
//       toast.warning("No seats selected. Redirecting...");
//       navigate(`/view-seats/${routeId}`);
//     } else {
//       setSelectedSeatNumbers(state.selectedSeatNumbers);
//     }
//   }, [state, routeId, navigate]);

//   const handleConfirmBooking = async () => {
//     const userId = localStorage.getItem("userId");
//     const payload = {
//       userId: parseInt(userId),
//       routeId: parseInt(routeId),
//       seatNumbers: selectedSeatNumbers,
//     };

//     try {
//       await bookTicket(payload);
//       toast.success("Booking confirmed!");
//       navigate("/");
//     } catch (err) {
//       console.error(err);
//       toast.error("Booking failed. Try again.");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h3>Confirm Your Booking</h3>
//       <p>Seats Selected: {selectedSeatNumbers.join(", ")}</p>
//       <button className="btn btn-success" onClick={handleConfirmBooking}>
//         Confirm Booking
//       </button>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { useLocation, useParams, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { bookTicket } from "../services/bookingService"; // your API call

// export default function BookTicket() {
//   const { routeId } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   const { selectedSeatIds = [], selectedSeatNumbers = [] } = location.state || {};
//   const [bookingId, setBookingId] = useState(null);

//   const handleConfirmBooking = async () => {
//     if (selectedSeatIds.length === 0) {
//       toast.warning("No seats selected!");
//       return;
//     }

//     const userId = localStorage.getItem("userId");
//     const payload = {
//       userId: parseInt(userId),
//       routeId: parseInt(routeId),
//       seatNumbers: selectedSeatNumbers,
//     };

//     try {
//       const response = await bookTicket(payload); // API call

//       console.log("Booking API Response:", response);

//       // ✅ if backend returns { bookingId: 101, ... }
//       if (response && response.bookingId) {
//         setBookingId(response.bookingId);
//         toast.success(`Booking Confirmed! ID: ${response.bookingId}`);
//       } else {
//         toast.success("Booking Confirmed!");
//       }

//       // Redirect home after short delay
//       setTimeout(() => navigate("/"), 3000);
//     } catch (error) {
//       console.error("Booking failed:", error);
//       toast.error("Booking failed. Try again.");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         minWidth: "100vw",
//         margin: 0,
//         padding: "2rem",
//         backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/037/471/374/small/ai-generated-touristic-coach-bus-on-highway-road-intercity-regional-domestic-transportation-driving-urban-modern-tour-traveling-travel-journey-ride-moving-transport-concept-public-comfortable-photo.jpg')`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <div
//         style={{
//           backgroundColor: "rgba(0, 0, 0, 0.8)",
//           borderRadius: "16px",
//           padding: "2rem",
//           color: "white",
//           maxWidth: "600px",
//           width: "100%",
//           backdropFilter: "blur(6px)",
//         }}
//       >
//         <h3 className="text-center mb-4">Confirm Your Booking</h3>

//         {selectedSeatIds.length > 0 ? (
//           <div className="text-center">
//             <p>
//               <strong>Route ID:</strong> {routeId}
//             </p>
//             <p>
//               <strong>Selected Seats:</strong> {selectedSeatNumbers.join(", ")}
//             </p>
//             <p>
//               <strong>Total Seats:</strong> {selectedSeatIds.length}
//             </p>
//             {bookingId && (
//               <p style={{ color: "#4caf50", fontWeight: "bold" }}>
//                 ✅ Booking ID: {bookingId}
//               </p>
//             )}

//             <button className="btn btn-success mt-3" onClick={handleConfirmBooking}>
//               Confirm Booking
//             </button>
//           </div>
//         ) : (
//           <p className="text-center">No seats selected. Please go back and choose seats.</p>
//         )}
//       </div>

//       <ToastContainer position="top-center" autoClose={2500} />
//     </div>
//   );
// }

import React, { useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { bookTicket } from "../services/bookingService"; // API call

export default function BookTicket() {
  const { routeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { selectedSeatIds = [], selectedSeatNumbers = [] } = location.state || {};
  const [bookingDetails, setBookingDetails] = useState(null);

  const handleConfirmBooking = async () => {
    if (selectedSeatIds.length === 0) {
      toast.warning("No seats selected!");
      return;
    }

    const userId = localStorage.getItem("userId");
    const payload = {
      userId: parseInt(userId),
      routeId: parseInt(routeId),
      seatNumbers: selectedSeatNumbers,
    };

    try {
      const response = await bookTicket(payload); 
      console.log("Booking API Response:", response);

      if (response && response.bookingId) {
        setBookingDetails(response);
        toast.success(`Booking Confirmed! ID: ${response.bookingId}`);
      } else {
        toast.success("Booking Confirmed!");
      }

      
      setTimeout(() => navigate("/"), 4000);
    } catch (error) {
      console.error("Booking failed:", error);
      toast.error("Booking failed. Try again.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        margin: 0,
        padding: "2rem",
        backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/037/471/374/small/ai-generated-touristic-coach-bus-on-highway-road-intercity-regional-domestic-transportation-driving-urban-modern-tour-traveling-travel-journey-ride-moving-transport-concept-public-comfortable-photo.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          borderRadius: "16px",
          padding: "2rem",
          color: "white",
          maxWidth: "600px",
          width: "100%",
          backdropFilter: "blur(6px)",
        }}
      >
        <h3 className="text-center mb-4">Confirm Your Booking</h3>

        {selectedSeatIds.length > 0 ? (
          <div className="text-center">
            <p>
              <strong>Route ID:</strong> {routeId}
            </p>
            <p>
              <strong>Selected Seats:</strong> {selectedSeatNumbers.join(", ")}
            </p>
            <p>
              <strong>Total Seats:</strong> {selectedSeatIds.length}
            </p>

            {bookingDetails && (
              <div style={{ marginTop: "1rem" }}>
                <p style={{ color: "#4caf50", fontWeight: "bold" }}>
                  ✅ Booking ID: {bookingDetails.bookingId}
                </p>
                <p>
                  <strong>Payment Status:</strong> {bookingDetails.paymentStatus}
                </p>
                <p>
                  <strong>Total Fare:</strong> ₹{bookingDetails.totalFare}
                </p>
              </div>
            )}

            <button
              className="btn btn-success mt-3"
              onClick={handleConfirmBooking}
            >
              Confirm Booking
            </button>
          </div>
        ) : (
          <p className="text-center">
            No seats selected. Please go back and choose seats.
          </p>
        )}
      </div>

      <ToastContainer position="top-center" autoClose={2500} />
    </div>
  );
}

