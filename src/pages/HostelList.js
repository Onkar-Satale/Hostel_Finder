// src/pages/Home.js or wherever you're listing hostels
import React from "react";
import HostelCard from "../components/HostelCard";

const hostels = [
  {
    id: "1",
    name: "Greenview Hostel",
    location: "Katraj,Pune",
    price: 4500,
    image: "https://source.unsplash.com/250x150/?hostel,room",
  },
  {
    id: "2",
    name: "BlueSky Residency",
    location: "Dhanakawadi,Pune",
    price: 9000,
    image: "https://source.unsplash.com/250x150/?hostel,building",
  },
  {
    id: "3",
    name: "Comfort Stay",
    location: "Katraj,Pune",
    price: 5200,
    image: "https://source.unsplash.com/250x150/?hostel,bedroom",
  },
  {
    id: "4",
    name: "Vyas Hostel",
    location: "Dhanakawadi,Pune",
    price: 4500,
    image: "https://source.unsplash.com/250x150/?hostel,room",
  },
  {
    id: "5",
    name: "RadheKrishna Residency",
    location: "Katraj,Pune",
    price: 3900,
    image: "https://source.unsplash.com/250x150/?hostel,building",
  },
  {
    id: "6",
    name: "Ghar...",
    location: "Dhanakawadi,Pune",
    price: 5900,
    image: "https://source.unsplash.com/250x150/?hostel,bedroom",
  },
  {
    id: "7",
    name: "Greenview Stay",
    location: "Katraj,Pune",
    price: 4500,
    image: "https://source.unsplash.com/250x150/?hostel,room",
  },
  {
    id: "8",
    name: "Your BlueSky ",
    location: "Dhanakawadi,Pune",
    price: 4000,
    image: "https://source.unsplash.com/250x150/?hostel,building",
  },
  {
    id: "9",
    name: "Haunted one",
    location: "Katraj,Pune",
    price: 5200,
    image: "https://source.unsplash.com/250x150/?hostel,bedroom",
  },
  {
    id: "10",
    name: "Bhoot Bangla",
    location: "Dhanakawadi,Pune",
    price: 5300,
    image: "https://source.unsplash.com/250x150/?hostel,bedroom",
  },
];

const Home = () => {
  return (

    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", marginTop: "40px" }}>
      {hostels.map((hostel) => (
        <HostelCard
          key={hostel.id}
          id={hostel.id}
          name={hostel.name}
          location={hostel.location}
          price={hostel.price}
          image={hostel.image}
        />
      ))}
    </div>
  );
};

export default Home;
