import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>LuxuryStay</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/restaurant">Restaurant</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}

export default Navbar;