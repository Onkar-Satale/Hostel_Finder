import React from "react";
import { useParams } from "react-router-dom";

const HostelDetail = () => {
  const { id } = useParams();

  //Hostel dummy data
  const hostel = {
    name: "Green View Hostel",
    location: "Pune",
    price: 6000,
    image: "https://via.placeholder.com/400",
    description: "Spacious hostel with Wi-Fi and Mess included",
    photos: ["https://via.placeholder.com/150", "https://via.placeholder.com/150"],
    contact: {
      phone: "+91-9876543210",
      email: "owner@greenview.com",
    },
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{hostel.name}</h2>
      <p><strong>Location:</strong> {hostel.location}</p>
      <p><strong>Price:</strong> ₹{hostel.price} / month</p>
      <p><strong>Description:</strong> {hostel.description}</p>

      <div>
        <strong>Photos:</strong>
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          {hostel.photos.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Hostel"
              style={{ width: "150px", borderRadius: "8px" }}
            />
          ))}
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <strong>Contact Owner:</strong>
        <p>📞 {hostel.contact.phone}</p>
        <p>📧 {hostel.contact.email}</p>
      </div>
    </div>
  );
};

export default HostelDetail;
