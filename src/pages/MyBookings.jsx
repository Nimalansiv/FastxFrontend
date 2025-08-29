// import React, { useEffect, useState } from "react";
// import {
//   getMyBookings,
//   cancelBooking,
//   getSeatsForBooking,
//   cancelSelectedSeats,
// } from "../services/bookingService";
// import { processPayment } from "../services/paymentService";
// import { generateTicketPDF } from "../utils/pdfGenerator";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export default function MyBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [activePaymentBookingId, setActivePaymentBookingId] = useState(null);
//   const [paymentData, setPaymentData] = useState({
//     bookingId: "",
//     amount: 0,
//     paymentMethod: "UPI",
//     upiId: "",
//     cardNumber: "",
//     cardHolder: "",
//     bankName: "",
//     accountNumber: ""
//   });

//   const [seatsModalBookingId, setSeatsModalBookingId] = useState(null);
//   const [seatList, setSeatList] = useState([]);
//   const [selectedSeats, setSelectedSeats] = useState([]);

//   const loadBookings = async () => {
//     try {
//       const data = await getMyBookings();
//       setBookings(data);
//     } catch (error) {
//       toast.error("Error loading bookings");
//     }
//   };

//   useEffect(() => {
//     loadBookings();
//   }, []);

//   const handlePayNow = (booking) => {
//     setPaymentData({
//       bookingId: booking.bookingId,
//       amount: booking.totalFare,
//       paymentMethod: "UPI",
//       upiId: "",
//       cardNumber: "",
//       cardHolder: "",
//       bankName: "",
//       accountNumber: ""
//     });
//     setActivePaymentBookingId(booking.bookingId);
//   };

//   const validatePayment = () => {
//     const method = paymentData.paymentMethod;
//     if (method === "UPI") {
//       if (!paymentData.upiId.includes("@")) {
//         toast.error("Invalid UPI ID. It must contain '@'.");
//         return false;
//       }
//     } else if (method === "Card") {
//       if (!/^\d{16}$/.test(paymentData.cardNumber)) {
//         toast.error("Card number must be 16 digits.");
//         return false;
//       }
//       if (!paymentData.cardHolder.trim()) {
//         toast.error("Card holder name is required.");
//         return false;
//       }
//     } else if (method === "NetBanking") {
//       if (!paymentData.bankName.trim()) {
//         toast.error("Bank name is required.");
//         return false;
//       }
//       if (!/^\d{16}$/.test(paymentData.accountNumber)) {
//         toast.error("Account number must be 16 digits.");
//         return false;
//       }
//     }
//     return true;
//   };

//   const handlePaymentSubmit = async (e) => {
//     e.preventDefault();
//     if (!validatePayment()) return;
//     try {
//       const res = await processPayment(paymentData);
//       toast.success(res.message || "Payment successful.");
//       setActivePaymentBookingId(null);
//       loadBookings();
//     } catch {
//       toast.error("Payment failed. Please try again.");
//     }
//   };

//   const handleCancelBooking = async (bookingId) => {
//     if (window.confirm("Do you want to cancel this booking?")) {
//       try {
//         await cancelBooking(bookingId);
//         toast.success("Booking cancelled successfully.");
//         loadBookings();
//       } catch {
//         toast.error("Failed to cancel booking");
//       }
//     }
//   };

//   const handleOpenSeatsModal = async (bookingId) => {
//     try {
//       const seats = await getSeatsForBooking(bookingId);
//       setSeatList(seats);
//       setSeatsModalBookingId(bookingId);
//       setSelectedSeats([]);
//     } catch {
//       toast.error("Failed to load seats");
//     }
//   };

//   const handleSeatChange = (seatId) => {
//     setSelectedSeats((prev) =>
//       prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
//     );
//   };

//   const handleCancelSelectedSeats = async () => {
//     if (selectedSeats.length === 0) {
//       toast.warning("Select at least one seat to cancel.");
//       return;
//     }
//     try {
//       await cancelSelectedSeats({
//         bookingId: seatsModalBookingId,
//         seatIds: selectedSeats
//       });
//       toast.success("Selected seats cancelled.");
//       setSeatsModalBookingId(null);
//       loadBookings();
//     } catch {
//       toast.error("Failed to cancel selected seats");
//     }
//   };

//   return (
//     <div style={{
//       minHeight: "100vh",
//       backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/037/471/374/small/ai-generated-touristic-coach-bus-on-highway-road-intercity-regional-domestic-transportation-driving-urban-modern-tour-traveling-travel-journey-ride-moving-transport-concept-public-comfortable-photo.jpg')`,
//       backgroundSize: "cover",
//       padding: "2rem"
//     }}>
//       <div className="container bg-dark bg-opacity-75 text-light p-4 rounded">
//         <h2 className="text-center mb-4">My Bookings</h2>

//         <div className="table-responsive">
//           <table className="table table-dark table-striped">
//             <thead className="table-light text-dark">
//               <tr>
//                 <th>Booking ID</th>
//                 <th>Route</th>
//                 <th>No. of Seats</th>
//                 <th>Total Fare</th>
//                 <th>Status</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {bookings.map((booking) => (
//                 <React.Fragment key={booking.bookingId}>
//                   <tr>
//                     <td>{booking.bookingId}</td>
//                     <td>{`${booking.origin} → ${booking.destination}`}</td>
//                     <td>{booking.noOfSeats}</td>
//                     <td>₹{booking.totalFare}</td>
//                     <td>{booking.status}</td>
//                     <td>
//                       {booking.status === "PaymentPending" && (
//                         <button className="btn btn-success btn-sm" onClick={() => handlePayNow(booking)}>Pay Now</button>
//                       )}
//                       {booking.status === "Booked" && (
//                         <>
//                           <button className="btn btn-danger btn-sm me-2" onClick={() => handleCancelBooking(booking.bookingId)}>Cancel Booking</button>
//                           <button className="btn btn-warning btn-sm me-2" onClick={() => handleOpenSeatsModal(booking.bookingId)}>Cancel Seats</button>
//                           <button className="btn btn-primary btn-sm" onClick={async () => {
//                             const seats = await getSeatsForBooking(booking.bookingId);
//                             const seatNumbers = seats.filter(s => !s.isCancelled).map(s => s.seatNumber);
//                             generateTicketPDF({ ...booking, seats: seatNumbers });
//                           }}>Download Ticket</button>
//                         </>
//                       )}
//                     </td>
//                   </tr>

                 
//                   {activePaymentBookingId === booking.bookingId && (
//                     <tr>
//                       <td colSpan="6">
//                         <form onSubmit={handlePaymentSubmit} className="bg-light text-dark p-3 rounded">
//                           <h5>Make Payment</h5>
//                           <div className="row mb-2">
//                             <div className="col">
//                               <label className="form-label">Amount</label>
//                               <input type="text" className="form-control" value={paymentData.amount} readOnly />
//                             </div>
//                             <div className="col">
//                               <label className="form-label">Payment Method</label>
//                               <select className="form-select" value={paymentData.paymentMethod}
//                                 onChange={(e) => setPaymentData({ ...paymentData, paymentMethod: e.target.value })}>
//                                 <option value="UPI">UPI</option>
//                                 <option value="Card">Card</option>
//                                 <option value="NetBanking">NetBanking</option>
//                               </select>
//                             </div>
//                           </div>

//                           {paymentData.paymentMethod === "UPI" && (
//                             <div className="mb-2">
//                               <label className="form-label">UPI ID</label>
//                               <input type="text" className="form-control" placeholder="example@upi"
//                                 value={paymentData.upiId}
//                                 onChange={(e) => setPaymentData({ ...paymentData, upiId: e.target.value })}
//                                 required />
//                             </div>
//                           )}

//                           {paymentData.paymentMethod === "Card" && (
//                             <>
//                               <div className="mb-2">
//                                 <label className="form-label">Card Number</label>
//                                 <input type="text" className="form-control" maxLength="16"
//                                   placeholder="1234567890123456"
//                                   value={paymentData.cardNumber}
//                                   onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
//                                   required />
//                               </div>
//                               <div className="mb-2">
//                                 <label className="form-label">Card Holder Name</label>
//                                 <input type="text" className="form-control"
//                                   value={paymentData.cardHolder}
//                                   onChange={(e) => setPaymentData({ ...paymentData, cardHolder: e.target.value })}
//                                   required />
//                               </div>
//                             </>
//                           )}

//                           {paymentData.paymentMethod === "NetBanking" && (
//                             <>
//                               <div className="mb-2">
//                                 <label className="form-label">Bank Name</label>
//                                 <input type="text" className="form-control"
//                                   value={paymentData.bankName}
//                                   onChange={(e) => setPaymentData({ ...paymentData, bankName: e.target.value })}
//                                   required />
//                               </div>
//                               <div className="mb-2">
//                                 <label className="form-label">Account Number</label>
//                                 <input type="text" className="form-control" maxLength="16"
//                                   placeholder="1234567890123456"
//                                   value={paymentData.accountNumber}
//                                   onChange={(e) => setPaymentData({ ...paymentData, accountNumber: e.target.value })}
//                                   required />
//                               </div>
//                             </>
//                           )}

//                           <div className="text-end">
//                             <button type="submit" className="btn btn-primary me-2">Submit</button>
//                             <button type="button" className="btn btn-secondary" onClick={() => setActivePaymentBookingId(null)}>Cancel</button>
//                           </div>
//                         </form>
//                       </td>
//                     </tr>
//                   )}
//                 </React.Fragment>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <ToastContainer position="top-right" autoClose={3000} />
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import {
  getBookingsByuserId,
  getBookingById,
  cancelBooking,
} from "../services/bookingService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [bookingId, setBookingId] = useState("");

  const fetchMyBookings = async () => {
    try {
      // Assuming your backend service needs the userId for this call
      const userId = localStorage.getItem("userId");
      if (!userId) {
        toast.error("User ID not found. Please log in.");
        return;
      }
      const data = await getBookingsByuserId(userId);
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      //toast.error("Error loading your bookings.");
    }
  };

  const handleSearch = async () => {
    if (!bookingId.trim()) return;

    try {
      const booking = await getBookingById(bookingId);
      setBookings([booking]);
    } catch (err) {
      console.error(err);
      toast.info("No booking found for this ID.");
      setBookings([]);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await cancelBooking(id);
        toast.success("Booking cancelled successfully.");
        fetchMyBookings(); // Reload bookings after a successful cancellation
      } catch (err) {
        console.error(err);
        toast.error("Failed to cancel booking.");
      }
    }
  };

  const handleReset = () => {
    setBookingId("");
    fetchMyBookings();
  };

  useEffect(() => {
    fetchMyBookings();
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/037/471/374/small/ai-generated-touristic-coach-bus-on-highway-road-intercity-regional-domestic-transportation-driving-urban-modern-tour-traveling-travel-journey-ride-moving-transport-concept-public-comfortable-photo.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "start",
        padding: "2rem",
        overflowY: "auto",
      }}
    >
      <div
        className="p-4"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          color: "#fff",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "1000px",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2 className="text-center mb-4">My Bookings</h2>

        <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
          <input
            type="number"
            placeholder="Search by Booking ID"
            className="form-control"
            style={{ maxWidth: "250px" }}
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
          />
          <button className="btn btn-warning" onClick={handleSearch}>
            Search
          </button>
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>

        <div className="table-responsive">
          <table className="table table-dark table-striped table-bordered text-center">
            <thead className="table-light text-dark">
              <tr>
                <th>Booking ID</th>
                <th>Route ID</th>
                <th>No. of Seats</th>
                <th>Total Fare</th>
                <th>Status</th>
                <th>Booking Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((b) => (
                  <tr key={b.bookingId}>
                    <td>{b.bookingId}</td>
                    <td>{b.routeId}</td>
                    <td>{b.noOfSeats}</td>
                    <td>₹{b.totalFare}</td>
                    <td>{b.status}</td>
                    <td>{new Date(b.bookingDate).toLocaleString()}</td>
                    <td>
                      {b.status === "Booked" && (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleCancel(b.bookingId)}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-muted">
                    No bookings to show
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getMyBookings } from "../services/bookingService"; // your API service
// import { toast } from "react-toastify";

// export default function MyBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const fetchBookings = async () => {
//     try {
//       const userId = localStorage.getItem("userId"); // or however you store logged in user
//       const data = await getMyBookings(userId);
//       setBookings(data);
//     } catch (error) {
//       toast.error("Failed to load bookings");
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancel = (bookingId) => {
//     // navigate to cancel page for full/partial seat cancel
//     navigate(`/cancel/${bookingId}`);
//   };

//   if (loading) {
//     return <p className="text-center">Loading your bookings...</p>;
//   }

//   if (bookings.length === 0) {
//     return <p className="text-center">No bookings found.</p>;
//   }

//   return (
//     <div className="container mt-4">
//       <h2 className="mb-4">My Bookings</h2>
//       <table className="table table-bordered">
//         <thead>
//           <tr>
//             <th>Booking ID</th>
//             <th>Route</th>
//             <th>Seats</th>
//             <th>Total Fare</th>
//             <th>Status</th>
//             <th>Refund Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((b) => (
//             <tr key={b.bookingId}>
//               <td>{b.bookingId}</td>
//               <td>{b.route?.origin} → {b.route?.destination}</td>
//               <td>{b.noOfSeats}</td>
//               <td>₹{b.totalFare}</td>
//               <td>{b.status}</td>
//               <td>{b.refundStatus || "N/A"}</td>
//               <td>
//                 {b.status !== "Canceled" && b.status !== "Refunded" ? (
//                   <button
//                     className="btn btn-danger btn-sm"
//                     onClick={() => handleCancel(b.bookingId)}
//                   >
//                     Cancel
//                   </button>
//                 ) : (
//                   <span className="text-muted">Already Cancelled</span>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
