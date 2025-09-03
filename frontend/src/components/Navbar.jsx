import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">FleetLink Booking</h1>
      <div className="nav-links">
        <Link to="/add">Add Vehicle</Link>
        <Link to="/search">Search & Book</Link>
        <Link to="/showBooking">Show Bookings</Link>
      </div>
    </nav>
  );
}

export default Navbar;
