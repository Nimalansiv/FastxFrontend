import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "User") {
      alert("Access Denied. Only users allowed.");
      navigate("/");
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) return null;

  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/037/471/374/original/ai-generated-touristic-coach-bus-on-highway-road-intercity-regional-domestic-transportation-driving-urban-modern-tour-traveling-travel-journey-ride-moving-transport-concept-public-comfortable-photo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          width: "220px",
          backgroundColor: "rgba(0,0,0,0.7)",
          color: "#fff",
          padding: "2rem 1rem",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3 className="text-center fw-bold mb-4">User</h3>

        <button onClick={() => navigate("/SearchRoutes")} className="btn btn-outline-light mb-2">
          Search Routes
        </button>
        <button onClick={() => navigate("/view-routes")} className="btn btn-outline-light mb-2">
          View All Routes
        </button>
        <button onClick={() => navigate("/view-buses")} className="btn btn-outline-light mb-2">
          View All Buses
        </button>
        <button onClick={() => navigate("/my-bookings")} className="btn btn-outline-light mb-2">
          My Bookings
        </button>
        <button onClick={() => navigate("/my-payment")} className="btn btn-outline-light mb-2">
          My Payments
        </button>
        <button onClick={() => navigate("/my-refunds")} className="btn btn-outline-light mb-2">
          My Refunds
        </button>
        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="btn btn-danger mt-3"
        >
          Logout
        </button>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "2rem",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            color: "#fff",
            padding: "3rem",
            borderRadius: "16px",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backdropFilter: "blur(6px)",
          }}
        >
          <h2 className="mb-3">Welcome, User!</h2>
          <p>Use the sidebar to explore routes, buses, bookings, and payments.</p>
        </div>
      </div>
    </div>
  );
}
