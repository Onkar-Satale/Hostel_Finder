
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const navigate = useNavigate(); //  Hook to navigate 

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.displayName) {
        setUsername(currentUser.displayName);
      } else if (currentUser && currentUser.email) {
        const nameFromEmail = currentUser.email.split("@")[0];
        setUsername(nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1));
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out!");
      navigate("/"); // Redirect to WelcomePage after logout
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout failed. Try again.");
    }
  };

  return (
    <nav className="navbar">
      <h1 className="logo">
        {user ? `Welcome, ${username}` : "HostelFinder"}
      </h1>
      <div className="nav-links">
        {user ? (
          <button className="nav-btn" onClick={handleLogout}>Logout</button>
        ) : (
          <>
            <Link to="/login">
              <button className="nav-btn">Login</button>
            </Link>
            <Link to="/signup">
              <button className="nav-btn">Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
