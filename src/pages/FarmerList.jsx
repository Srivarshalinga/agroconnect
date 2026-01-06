import React, { useEffect, useState } from "react";
import "../styles/FarmerList.css";
import Storage from "../utils/localStorageService"; 

const FarmerList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const stored =Storage.get("products") || [];
    setProducts(stored);
  }, []);

  // Group products by farmer (you can add 'farmerName' while saving products)
  const groupedByFarmer = products.reduce((acc, product) => {
    const farmer = product.farmerName || "Unknown Farmer";
    if (!acc[farmer]) acc[farmer] = [];
    acc[farmer].push(product);
    return acc;
  }, {});

  return (
    <div className="farmer-list-page">
      <h2>Farmers and Their Crops</h2>
      {Object.entries(groupedByFarmer).map(([farmer, crops]) => (
        <div key={farmer} className="farmer-block">
          <h3>{farmer}</h3>
          <div className="crops-list">
            {crops.map((crop) => (
              <div key={crop.id} className="crop-card">
                <img src={crop.image} alt={crop.title} />
                <p>{crop.title}</p>
                <p>Rs. {crop.price} / kg</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FarmerList;
