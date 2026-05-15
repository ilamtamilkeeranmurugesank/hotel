import { useState } from "react";
import biryani from '../images/biryani.jpg'

function Restaurant() {
  const [cart, setCart] = useState([]);

  const foods = [
    { name: "Biryani", price: 250, img: "biryani" },
    { name: "Pizza", price: 300, img: "pizza" },
    { name: "Burger", price: 200, img: "burger" },
    { name: "Fried Rice", price: 180, img: "fried-rice" },
    { name: "Noodles", price: 150, img: "noodles" },
    { name: "Chicken 65", price: 220, img: "chicken" },
    { name: "Paneer Butter Masala", price: 240, img: "paneer" },
    { name: "Parotta", price: 100, img: "parotta" },
    { name: "Dosa", price: 80, img: "dosa" },
    { name: "Ice Cream", price: 120, img: "ice-cream" },
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h2>Restaurant Menu</h2>

      {/* FOOD LIST */}
      <div className="grid">
        {foods.map((food, index) => (
          <div className="card" key={index}>
            <img
              src={`https://source.unsplash.com/300x200/?${food.img}`}
              alt={food.name}
            />
            <h3>{food.name}</h3>
            <p>₹{food.price}</p>

            <button onClick={() => addToCart(food)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* CART SECTION */}
      <h2 style={{ marginTop: "40px" }}>Cart</h2  >

      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        <div>
          {cart.map((item, i) => (
            <p key={i}>
              {item.name} - ₹{item.price}
            </p>
          ))}

          <h3>Total: ₹{total}</h3>
        </div>
      )}
    </div>
  );
}

export default Restaurant;