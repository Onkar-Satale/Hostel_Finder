import React from "react";
import { useNavigate } from "react-router-dom";

const HostelCard = ({ id, name, location, price, image }) => {
    const navigate = useNavigate();

    const safeImage = image || "https://via.placeholder.com/250x150?text=No+Image";
    const safeName = name || "Unknown Hostel";
    const safeLocation = location || "Unknown Location";
    const safePrice = price || "N/A";

    const handleSeeMore = () => {
        navigate(`/hostels/${id}`);
    };

    return (
        <div style={styles.card}>
            <img src={safeImage} alt={safeName} style={styles.image} />
            <h3>{safeName}</h3>
            <p>{safeLocation}</p>
            <p>₹{safePrice} / month</p>
            <button style={styles.button} onClick={handleSeeMore}>See More</button>
        </div>
    );
};

const styles = {
    card: {
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "16px",
        width: "250px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        margin: "10px auto",
        textAlign: "center",
    },
    image: {
        width: "100%",
        height: "150px",
        objectFit: "cover",
        borderRadius: "8px",
    },
    button: {
        marginTop: "10px",
        padding: "8px 16px",
        border: "none",
        backgroundColor: "#007bff",
        color: "#fff",
        borderRadius: "5px",
        cursor: "pointer",
    },
};

export default HostelCard;
