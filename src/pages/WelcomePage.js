import React from "react";
import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "20px 24px 24px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          width: "100%",
          backgroundColor: "#fff",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          borderRadius: "20px",
          padding: "32px",
          marginTop: "30px",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            color: "#1d4ed8",
            textAlign: "center",
            marginBottom: "16px",
          }}
        >
          Welcome to the PICT Hostel Finder 🚀
        </h2>

        <p
          style={{
            color: "#374151",
            fontSize: "18px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          Your go-to platform for finding the best hostels near PICT College.
          Whether you're from outside Pune or shifting within the city, we've
          got your back!
        </p>


        <div style={{ marginBottom: "24px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "#111827",
              marginBottom: "10px",
            }}
          >
            🌟 Why use this site?
          </h3>
          <ul style={{ paddingLeft: "20px", color: "#374151", marginBottom: "0px" }}>
            <li> Real hostel images uploaded by students & owners</li>
            <li> Ratings & reviews from PICT students</li>
            <li> Direct contact details — no broker involved</li>
            <li> Completely free to use</li>
          </ul>
        </div>

        {/* How it works */}
        <div style={{ marginBottom: "8px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "#111827",
              marginBottom: "10px",
            }}
          >
            🔎 How does it work?
          </h3>
          <ul style={{ paddingLeft: "20px", color: "#374151", marginBottom: "0px" }}>
            <li>👉 Check Hostels From Our Website.</li>
            <li>👉 Check the Photos and Rent of the Hostel.</li>
            <li>👉 Contact the hostel directly and schedule a visit.</li>
          </ul>
        </div>

        {/*  Disclaimer*/}
        <div
          style={{
            borderLeft: "5px solid #f59e0b",
            backgroundColor: "#fef3c7",
            padding: "16px",
            borderRadius: "10px",
            marginBottom: "20px",
            marginTop: "0px",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "#92400e",
              marginBottom: "10px",
            }}
          >
            ⚠️ Disclaimer
          </h3>
          <ul style={{ color: "#92400e", paddingLeft: "20px", margin: "0" }}>
            <li>
              Hostel images and details are user-submitted and may not reflect
              real-time conditions.
            </li>
            <li>
              We are <strong>not liable</strong> for deposit issues or false
              promises made by hostel owners.
            </li>
            <li>
              Always visit the hostel in-person before making payment decisions.
            </li>
          </ul>
        </div>

        {/*footer*/}
        <p
          style={{
            fontSize: "12px",
            color: "#6b7280",
            textAlign: "center",
            marginBottom: "0px",
          }}
        >
          Built with ❤️ by PICT students to support our community.
        </p>
      </div>
    </div>
  );
};

export default WelcomePage;
