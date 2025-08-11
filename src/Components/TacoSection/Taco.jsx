import { useState } from "react";
import "./Taco.css";

import Taco1 from "/src/assets/Taco/Taco1.png";
import Taco2 from "/src/assets/Taco/Taco2.png";
import Taco3 from "/src/assets/Taco/Taco3.png";
import Taco4 from "/src/assets/Taco/Taco4.png";

const TacoSection = () => {
  const Tacos = [
    {
      id: 1,
      name: "Veggie Wrap",
      image: Taco1,
      description: "Fresh veggies in a soft wrap",
      oldprice: 600,
      newprice: 480,
    },
    {
      id: 2,
      name: "Chicken Baguette",
      image: Taco2,
      description: "Crispy chicken on baguette",
      oldprice: 600,
      newprice: 480,
    },
    {
      id: 3,
      name: "Egg Sandwich",
      image: Taco3,
      description: "Egg and lettuce on bread",
      oldprice: 600,
      newprice: 480,
    },
    {
      id: 4,
      name: "Veggies Wrap",
      image: Taco4,
      description: "Fresh pizza",
      oldprice: 600,
      newprice: 480,
    },
  ];

  const [likes, setLikes] = useState(Array(Tacos.length).fill(false));

  const handleLike = (e, index) => {
    e.stopPropagation();
    const updatelikes = [...likes];
    updatelikes[index] = !updatelikes[index];
    setLikes(updatelikes);
  };

  return (
    <div className="menu-section">
      <h1>Taco Section</h1>
      <div className="menu-grid">
        {Tacos.map((taco, index) => (
          <div className="menu-card" key={taco.id}>
            <h3>{taco.name}</h3>
            <img src={taco.image} alt={taco.name} />
            <p>{taco.description}</p>

            <div className="price">
              <h3 className="oldpice">₹{taco.oldprice}</h3>
              <h3>{`₹${taco.newprice}`}</h3>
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

export default TacoSection;
