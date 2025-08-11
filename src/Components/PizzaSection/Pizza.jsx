import "./Pizza.css";
import pizza1 from "/src/assets/Pizza/pizza1.png";
import pizza2 from "/src/assets/Pizza/pizza2.png";
import pizza3 from "/src/assets/Pizza/pizza3.png";
import pizza4 from "/src/assets/Pizza/pizza4.png";
import { useState } from "react";

const Pizza = () => {
  const pizzas = [
    {
      id: 1,
      name: "Veggie Wrap",
      image: pizza1,
      description: "Fresh veggies in a soft wrap",
      oldprice: 500,
      newprice: 350,
    },
    {
      id: 2,
      name: "Chicken Baguette",
      image: pizza2,
      description: "Crispy chicken on baguette",
      oldprice: 480,
      newprice: 320,
    },
    {
      id: 3,
      name: "Egg Sandwich",
      image: pizza3,
      description: "Egg and lettuce on bread",
      oldprice: 600,
      newprice: 480,
    },
    {
      id: 4,
      name: "Veggies Wrap",
      image: pizza4,
      description: "Fresh pizza",
      oldprice: 900,
      newprice: 650,
    },
  ];

  // Boolean array for like status
  const [likes, setLikes] = useState(Array(pizzas.length).fill(false));

  const handleLike = (e, index) => {
    e.stopPropagation();
    const updatedLikes = [...likes];
    updatedLikes[index] = !updatedLikes[index];
    setLikes(updatedLikes);
  };

  return (
    <div className="sandwich-menu">
      <h1 className="h1">Sandwich Menu</h1>
      <div className="sandwich-grid">
        {pizzas.map((Pizza, index) => (
          <div key={Pizza.id} className="sandwich-card">
            <h3>{Pizza.name}</h3>
            <img src={Pizza.image} alt={Pizza.name} />
            <p>{Pizza.description}</p>
            <div className="price">
              <h3 className="oldpice">₹{Pizza.oldprice}</h3>
              <h3>{`₹${Pizza.newprice}`}</h3>
            </div>

            <div
              onClick={(e) => handleLike(e, index)}
              style={{ cursor: "pointer" }}
              className="likebtn"
            >
              {!likes[index] ? (
                <i className="fa-regular fa-heart"></i>
              ) : (
                <i className="fa-solid fa-heart" style={{ color: "red" }}></i>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pizza;
