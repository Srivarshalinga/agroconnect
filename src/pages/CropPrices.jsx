// src/pages/CropPrices.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CropPrices.css"; ;// for styling cards

const crops = [
  "banana", "bhindi", "brinjal", "cabbage",
  "Cotton", "green chilli", "green gram", "groundnut", "jowar",
  "mango", "Maize", "orange", "tomato", "turmeric"
];


// 🥦 Import icons
import { GiBanana, GiCorn, GiChiliPepper, GiGarlic, GiTomato, GiCarrot, GiCottonFlower, GiFruitTree, GiPeas, GiWheat, GiOrangeSlice, GiBroccoli, GiGrain } from "react-icons/gi";

const cropIcons = {
  banana: <GiBanana size={40} color="#f7c948" />,
  bhindi: <GiCarrot size={40} color="#7ed957" />, // Bhindi doesn't have a specific icon; using carrot for veggie
  brinjal: <GiFruitTree size={40} color="#a05eb5" />, // You can use this if you want to install extra icon sets
  cabbage: <GiBroccoli size={40} color="#a8df65" />,
  Cotton: <GiCottonFlower size={40} color="#ddd" />,
  "green chilli": <GiChiliPepper size={40} color="#54c33f" />,
  "green gram": <GiPeas size={40} color="#8ed081" />,
  groundnut: <GiGarlic size={40} color="#d4a373" />,
  jowar: <GiWheat size={40} color="#e4c580" />,
  mango: <GiFruitTree size={40} color="#fbc531" />,
  Maize: <GiCorn size={40} color="#f4d35e" />,
  orange: <GiOrangeSlice size={40} color="#ffa502" />,
  tomato: <GiTomato size={40} color="#e74c3c" />,
  turmeric: <GiGrain size={40} color="#f5a623" /> 
};

const CropPrices = () => {
  const navigate = useNavigate();

  const handleCardClick = (crop) => {
    // navigate(`crop-price/${crop}`);
    navigate(`${crop}`);
  };

  return (
    <div className="container my-4">
      <h3 className="mb-4">Explore by commodity</h3>
      <div className="row">
      {crops.map((crop, index) => (
  <div className="col-md-3 mb-4" key={index}>
    <div className="crop-card" onClick={() => handleCardClick(crop)}>
      <div className="text-center mb-2">
        {cropIcons[crop.toLowerCase()] || <GiFruitTree size={40} color="#ccc" />}
      </div>
      <h5 className="text-center text-capitalize">{crop}</h5>
    </div>
  </div>
))}
      </div>
    </div>
  );
};

export default CropPrices;

