import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/CropDetails.css";

// Generate next 12 months from current date
const getNext12Months = () => {
  const months = [];
  const now = new Date();

  for (let i = 1; i <= 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const label = date.toLocaleString("default", {
      month: "short",
      year: "numeric",
    });
    months.push(label);
  }

  return months;
};

const formatCropName = (name) =>
  name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const CropDetails = () => {
  const { cropName } = useParams();
  const [prediction, setPrediction] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [monthLabels, setMonthLabels] = useState([]);

  useEffect(() => {
    setMonthLabels(getNext12Months()); // update labels once on mount

    const fetchPrediction = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/predict/${cropName}`);
        const data = res.data;
        setPrediction(data.predicted_prices);
        setCurrentPrice(data.current_price);
      } catch (error) {
        console.error("Error fetching prediction:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrediction();
  }, [cropName]);

  return (
    <div className="crop-details-container">
      <h2>{formatCropName(cropName)} Price Forecast</h2>

      {loading ? (
        <p>Loading predictions...</p>
      ) : (
        <>
          {currentPrice && (
            <div className="current-price">
              <strong>Current Price:</strong> ₹{currentPrice}
            </div>
          )}

          <div className="price-graph">
            {prediction.length > 0 ? (
              <ul>
                {prediction.map((price, index) => (
                  <li key={index}>
                    <strong>{monthLabels[index] || `Month ${index + 1}`}:</strong> ₹{price.toFixed(2)}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No prediction data available.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CropDetails;







// // src/pages/CropDetails.jsx 
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from 'axios';
// import "../styles/CropDetails.css";

// const CropDetails = () => {
//   const { cropName } = useParams();  // from route like /crop/:cropName
//   const [prediction, setPrediction] = useState([]);
//   const [currentPrice, setCurrentPrice] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPrediction = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/predict/${cropName}`);
//         const data = res.data;
//         setPrediction(data.predicted_prices);
//         setCurrentPrice(data.current_price);
//       } catch (error) {
//         console.error("Error fetching prediction:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPrediction();
//   }, [cropName]);

//   return (
//     <div className="crop-details-container">
//       <h2>{cropName.charAt(0).toUpperCase() + cropName.slice(1)} Price Forecast</h2>

//       {loading ? (
//         <p>Loading predictions...</p>
//       ) : (
//         <>
//           {currentPrice && (
//             <div className="current-price">
//               <strong>Current Price:</strong> ₹{currentPrice}
//             </div>
//           )}

//           <div className="price-graph">
//             {prediction.length > 0 ? (
//               <ul>
//                 {prediction.map((price, index) => (
//                   <li key={index}>
//                     <strong>Month {index + 1}:</strong> ₹{price.toFixed(2)}
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p>No prediction data available.</p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default CropDetails;






// // // src/components/CropDetails.jsx
// // import React, { useEffect, useState } from "react";
// // import { useParams } from "react-router-dom";
// // import axios from 'axios';
// // import "../styles/CropDetails.css";

// // const CropDetails = () => {
// //   const { cropName } = useParams();
// //   const [prediction, setPrediction] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchPrediction = async () => {
// //       try {
// //         const res = await fetch(`http://localhost:5000/predict?crop=${cropName}`);
// //         const data = await res.json();
// //         setPrediction(data.predictions);
// //       } catch (error) {
// //         console.error("Error fetching prediction:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchPrediction();
// //   }, [cropName]);

// //   return (
// //     <div className="crop-details-container">
// //       <h2>{cropName.charAt(0).toUpperCase() + cropName.slice(1)} Price Forecast</h2>
// //       {loading ? (
// //         <p>Loading predictions...</p>
// //       ) : (
// //         <>
// //           <div className="price-graph">
// //             {prediction.length > 0 ? (
// //               <ul>
// //                 {prediction.map((price, index) => (
// //                   <li key={index}>
// //                     <strong>Month {index + 1}:</strong> ₹{price}
// //                   </li>
// //                 ))}
// //               </ul>
// //             ) : (
// //               <p>No prediction data available.</p>
// //             )}
// //           </div>
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default CropDetails;
