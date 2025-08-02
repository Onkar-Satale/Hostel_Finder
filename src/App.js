import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // ✅ Import Footer
import HostelList from "./pages/HostelList";
import WelcomePage from "./pages/WelcomePage";
import HostelDetail from "./pages/HostelDetail";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/hostels" element={<HostelList />} />
          <Route path="/hostels/:id" element={<HostelDetail />} />
        </Routes>
        <Footer /> {/* ✅ Added globally below all routes */}
      </div>
    </Router>
  );
}

export default App;
