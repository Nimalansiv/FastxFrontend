import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";
import { toast } from "react-toastify";

export default function BusOperatorDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "Bus Operator") {
      toast.error("Access Denied: Only bus operators allowed.");
      navigate("/");
    }
  }, []);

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
        <h3 style={{ marginBottom: "2rem", fontWeight: "bold", textAlign: "center" }}>
          Bus Operator
        </h3>
        <button
          onClick={() => navigate("/manage-routes")}
          className="btn btn-outline-light mb-2"
        >
          Manage Routes
        </button>
        <button
          onClick={() => navigate("/manage-bookings")}
          className="btn btn-outline-light mb-2"
        >
          Manage Bookings
        </button>
        <button onClick={() => navigate("/bus-operator/manage-refunds")} className="btn btn-outline-light mb-2">
  Manage Refunds
</button>
 <button onClick={() => navigate("/bus-operator/buses")} className="btn btn-outline-light mb-2">
          Manage Buses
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
          <h2 className="mb-3">Welcome, Bus Operator!</h2>
          <p>Use the sidebar to manage your routes and bookings.</p>
        </div>
      </div>
    </div>
  );
}