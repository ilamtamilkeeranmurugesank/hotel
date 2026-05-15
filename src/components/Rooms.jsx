function Rooms() {

  const bookRoom = () => {
    const loggedIn = localStorage.getItem("loggedIn");

    if (!loggedIn) {
      alert("Login first!");
      window.location.href = "/login";
    } else {
      alert("Room booked!");
    }
  };

  return (
    <div className="container">
      <h2>Rooms</h2>

      <div className="grid">
        <div className="card">
          <img src="https://source.unsplash.com/300x200/?hotel-room" />
          <h3>Deluxe Room</h3>
          <p>₹2000</p>
          <button onClick={bookRoom}>Book</button>
        </div>

        <div className="card">
          <img src="https://source.unsplash.com/300x200/?luxury-room" />
          <h3>Luxury Room</h3>
          <p>₹5000</p>
          <button onClick={bookRoom}>Book</button>
        </div>
      </div>
    </div>
  );
}

export default Rooms;