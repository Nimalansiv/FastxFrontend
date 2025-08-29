import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, login } from "../services/authService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { setAutoLogout } from "../utils/authUtils";
import { useAuth } from "../auth/AuthContext";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();
  const { auth, loginUser } = useAuth();

  useEffect(() => {
    if (auth.isLoggedIn) {
      const role = localStorage.getItem("role");
      if (role === "Admin") navigate("/admin");
      else if (role === "User") navigate("/user/dashboard");
      else if (role === "Bus Operator") navigate("/bus-operator/dashboard");
    }
  }, [auth.isLoggedIn, navigate]);

  const validateField = (name, value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    if (name === "email") {
      if (!value) return "Email is required.";
      else if (!emailRegex.test(value)) return "Enter a valid email address.";
      else if (value.length > 100) return "Email must be at most 100 characters.";
    }

    if (name === "password") {
      if (!value) return "Password is required.";
      else if (value.length < 8)
        return "Password must be at least 8 characters.";
      else if (value.length > 100)
        return "Password must be at most 100 characters.";
    }

    return "";
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const validateForm = () => {
    const newErrors = {
      email: validateField("email", email),
      password: validateField("password", password),
    };

    setErrors(newErrors);
    setTouched({ email: true, password: true });

    return !newErrors.email && !newErrors.password;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Fix the highlighted errors.");
      return;
    }

    try {
      const role = await login({ email, password });
      loginUser();
      toast.success("Login successful!");

      const token = localStorage.getItem("token");
      if (token) {
        setAutoLogout(token);
      }
    } catch (err) {
      toast.error("Login failed. Please check your credentials.");
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
          backgroundImage:"url('/Images/Bus.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "2rem",
          gap: "2rem",
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            color: "#fff",
            padding: "2rem",
            borderRadius: "16px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h1 style={{ fontSize: "2.5rem" }}>Welcome to FastX Bus Booking</h1>
          <p style={{ fontSize: "1.2rem", marginTop: "1rem" }}>
            Book your journey easily and securely!
          </p>
        </div>

        {!auth.isLoggedIn && (
          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                padding: "2rem",
                borderRadius: "16px",
                width: "100%",
                maxWidth: "350px",
                boxShadow: "0 0 10px rgba(0,0,0,0.3)",
              }}
            >
              <h4 className="mb-3 text-center fw-bold">Login</h4>
              <form onSubmit={handleLoginSubmit} noValidate>
                <div className="mb-3">
                  <label>Email:</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${touched.email && errors.email ? "is-invalid" : ""}`}
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (touched.email) {
                        const error = validateField("email", e.target.value);
                        setErrors((prev) => ({ ...prev, email: error }));
                      }
                    }}
                    onBlur={handleBlur}
                  />
                  {touched.email && errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>
                <div className="mb-3">
                  <label>Password:</label>
                  <input
                    type="password"
                    name="password"
                    className={`form-control ${touched.password && errors.password ? "is-invalid" : ""}`}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (touched.password) {
                        const error = validateField("password", e.target.value);
                        setErrors((prev) => ({ ...prev, password: error }));
                      }
                    }}
                    onBlur={handleBlur}
                  />
                  {touched.password && errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>
              <p className="text-center mt-3">
  <a href="/forgot-password" style={{ fontSize: "0.9rem" }}>Forgot Password?</a>
</p>
<p className="text-center">
  New user? <a href="/register">Register here</a>
</p>

            </div>
          </div>
        )}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}