// // src/pages/CropPriceDetail.jsx
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { Line } from "react-chartjs-2";
// import "chart.js/auto";

// const CropPriceDetail = () => {
//   const { cropName } = useParams();
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     const fetchPriceData = async () => {
//       try {
//         const response = await axios.post("http://localhost:5000/predict", {
//           crop: cropName
//         });
//         setData(response.data);
//       } catch (error) {
//         console.error("Error fetching crop data:", error);
//       }
//     };
//     fetchPriceData();
//   }, [cropName]);

//   return (
//     <div className="container my-4">
//       <h3>{cropName} Price Prediction</h3>
//       {data ? (
//         <>
//           <p><strong>Current Price:</strong> ₹{data.current_price}</p>
//           <h5>Next 12 Months Prediction</h5>
//           <Line
//             data={{
//               labels: data.predicted_months,
//               datasets: [
//                 {
//                   label: `${cropName} Price (₹)`,
//                   data: data.predicted_prices,
//                   borderColor: "#355F25",
//                   backgroundColor: "rgba(53, 95, 37, 0.1)",
//                 }
//               ],
//             }}
//             options={{
//               responsive: true,
//               maintainAspectRatio: false,
//               plugins: {
//                 legend: {
//                   position: "top",
//                 },
//               },
//             }}
//             height={300}
//           />
//         </>
//       ) : (
//         <p>Loading...</p>
//       )}
//     </div>
//   );
// };

// export default CropPriceDetail;




// // src/pages/CropPriceDetail.jsx
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { Line } from "react-chartjs-2";
// import "chart.js/auto";
// import "../styles/CropDetails.css";

// const cropImages = {
//   banana: "/assets/crops/banana.svg",
//   bhindi: "/assets/crops/bhindi.svg",
//   brinjal: "/assets/crops/brinjal.svg",
//   cabbage: "/assets/crops/cabbage.svg",
//   Cotton: "/assets/crops/cotton.svg",
//   "green chilli": "/assets/crops/greenchilli.svg",
//   "green gram": "/assets/crops/greengram.svg",
//   groundnut: "/assets/crops/groundnut.svg",
//   jowar: "/assets/crops/jowar.svg",
//   mango: "/assets/crops/mango.svg",
//   Maize: "/assets/crops/maize.svg",
//   orange: "/assets/crops/orange.svg",
//   tomato: "/assets/crops/tomato.svg",
//   turmeric: "/assets/crops/turmeric.svg",
// };

// const CropPriceDetail = () => {
//   const { cropName } = useParams();
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     const fetchPriceData = async () => {
//       try {
//         const response = await axios.post("http://localhost:5000/predict", {
//           crop: cropName,
//         });
//         setData(response.data);
//       } catch (error) {
//         console.error("Error fetching crop data:", error);
//       }
//     };
//     fetchPriceData();
//   }, [cropName]);

//   return (
//     <div className="container my-4 crop-detail-page">
//       <h2 className="mb-3 text-capitalize">{cropName} Price Forecast</h2>

//       {data ? (
//         <>
//           <div className="crop-detail-header d-flex align-items-center gap-4 mb-4">
//             <img
//               src={cropImages[cropName] || "/assets/default.png"}
//               alt={cropName}
//               className="crop-detail-image"
//             />
//             <div>
//               <p><strong>Current Price:</strong> ₹{data.current_price}</p>
//               <p><strong>Forecast Months:</strong> {data.dates?.length} months</p>
//             </div>
//           </div>

//           <h5>12-Month Forecast</h5>
//           <div style={{ height: "300px" }}>
//             <Line
//               data={{
//                 labels: data.dates,
//                 datasets: [
//                   {
//                     label: "Predicted Price (₹)",
//                     data: data.predictions,
//                     fill: true,
//                     borderColor: "#355F25",
//                     backgroundColor: "rgba(53, 95, 37, 0.1)",
//                   },
//                 ],
//               }}
//               options={{
//                 responsive: true,
//                 plugins: {
//                   legend: {
//                     position: "top",
//                   },
//                 },
//               }}
//             />
//           </div>
//         </>
//       ) : (
//         <p>Loading crop data...</p>
//       )}
//     </div>
//   );
// };

// export default CropPriceDetail;






// // src/pages/CropPriceDetail.jsx
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { Line } from "react-chartjs-2";
// import "chart.js/auto";
// import "../styles/CropDetails.css";

// // Crop images (lowercase keys)
// const cropImages = {
//   banana: "/assets/crops/banana.svg",
//   bhindi: "/assets/crops/bhindi.svg",
//   brinjal: "/assets/crops/brinjal.svg",
//   cabbage: "/assets/crops/cabbage.svg",
//   cotton: "/assets/crops/cotton.svg",
//   "green chilli": "/assets/crops/greenchilli.svg",
//   "green gram": "/assets/crops/greengram.svg",
//   groundnut: "/assets/crops/groundnut.svg",
//   jowar: "/assets/crops/jowar.svg",
//   mango: "/assets/crops/mango.svg",
//   maize: "/assets/crops/maize.svg",
//   orange: "/assets/crops/orange.svg",
//   tomato: "/assets/crops/tomato.svg",
//   turmeric: "/assets/crops/turmeric.svg",
// };

// const CropPriceDetail = () => {
//   const { cropName } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const lowerCrop = cropName.toLowerCase();

//   useEffect(() => {
//     const fetchPriceData = async () => {
//       try {
//         const response = await axios.post("http://localhost:5000/predict", {
//           crop: lowerCrop,
//         });
//         setData(response.data);
//       } catch (error) {
//         console.error("Error fetching crop data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPriceData();
//   }, [lowerCrop]);

//   return (
//     <div className="container my-4 crop-detail-page">
//       <h2 className="mb-3 text-capitalize">{cropName} Price Forecast</h2>

//       {loading ? (
//         <p>Loading crop data...</p>
//       ) : data ? (
//         <>
//           <div className="crop-detail-header d-flex align-items-center gap-4 mb-4">
//             <img
//               src={cropImages[lowerCrop] || "/assets/default.png"}
//               alt={cropName}
//               className="crop-detail-image"
//               style={{ width: "120px", height: "120px" }}
//             />
//             <div>
//               <p><strong>Current Price:</strong> ₹{data.current_price}</p>
//               <p><strong>Forecast Period:</strong> {data.dates?.length} months</p>
//             </div>
//           </div>

//           <h5 className="mt-4 mb-3">12-Month Forecast</h5>
//           <div style={{ height: "320px" }}>
//             <Line
//               data={{
//                 labels: data.dates,
//                 datasets: [
//                   {
//                     label: "Predicted Price (₹)",
//                     data: data.predictions,
//                     fill: true,
//                     borderColor: "#355F25",
//                     backgroundColor: "rgba(53, 95, 37, 0.2)",
//                   },
//                 ],
//               }}
//               options={{
//                 responsive: true,
//                 plugins: {
//                   legend: { display: true, position: "top" },
//                 },
//               }}
//             />
//           </div>
//         </>
//       ) : (
//         <p>Failed to load data for {cropName}</p>
//       )}
//     </div>
//   );
// };

// export default CropPriceDetail;




// // src/pages/CropPriceDetail.jsx (better version)
// import React, { useEffect, useState, useCallback } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { Line } from "react-chartjs-2";
// import "chart.js/auto";
// import "../styles/CropDetails.css";

// // Crop images (lowercase keys)
// const cropImages = {
//   banana: "/assets/crops/banana.svg",
//   bhindi: "/assets/crops/bhindi.svg",
//   brinjal: "/assets/crops/brinjal.svg",
//   cabbage: "/assets/crops/cabbage.svg",
//   cotton: "/assets/crops/cotton.svg",
//   "green chilli": "/assets/crops/greenchilli.svg",
//   "green gram": "/assets/crops/greengram.svg",
//   groundnut: "/assets/crops/groundnut.svg",
//   jowar: "/assets/crops/jowar.svg",
//   mango: "/assets/crops/mango.svg",
//   maize: "/assets/maize.avif",
//   orange: "/assets/crops/orange.svg",
//   tomato: "/assets/crops/tomato.svg",
//   turmeric: "/assets/crops/turmeric.svg",
// };

// const LoadingPulse = () => (
//   <div className="loading-pulse">
//     <div className="pulse-container">
//       <div className="pulse-bubble pulse-bubble-1"></div>
//       <div className="pulse-bubble pulse-bubble-2"></div>
//       <div className="pulse-bubble pulse-bubble-3"></div>
//     </div>
//     <div>Analyzing crop data...</div>
//   </div>
// );

// const CropPriceDetail = () => {
//   const { cropName } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [loadingTimeout, setLoadingTimeout] = useState(false);

//   const lowerCrop = cropName?.toLowerCase();

//   const fetchPriceData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       // Set a timeout to show loading state for minimum time
//       const timeoutId = setTimeout(() => {
//         setLoadingTimeout(true);
//       }, 800);

//       const response = await axios.post("http://localhost:5000/predict", {
//         crop: lowerCrop,
//       });
      
//       setData(response.data);
//       clearTimeout(timeoutId);
      
//     } catch (error) {
//       console.error("Error fetching crop data:", error);
//       setError("Failed to load prediction data. Please try again.");
//     } finally {
//       // Always set loading to false
//       setLoading(false);
//       setLoadingTimeout(false);
//     }
//   }, [lowerCrop]);

//   useEffect(() => {
//     fetchPriceData();
    
//     // Clean up any pending timeouts on unmount
//     return () => {
//       setLoadingTimeout(false);
//     };
//   }, [fetchPriceData]);

//   // Determine if we should show the loading state
//   const showLoading = loading || loadingTimeout;

//   return (
//     <div className="container my-4 crop-detail-page">
//       <h2 className="mb-3 text-capitalize">{cropName} Price Forecast</h2>

//       {error && <div className="alert alert-danger">{error}</div>}

//       {showLoading ? (
//         <div className="prediction-loading-container">
//           <LoadingPulse />
//         </div>
//       ) : data ? (
//         <>
//           <div className="crop-detail-header d-flex align-items-center gap-4 mb-4">
//             <img
//               src={cropImages[lowerCrop] || "/assets/default.png"}
//               alt={cropName}
//               className="crop-detail-image"
//               style={{ width: "120px", height: "120px" }}
//             />
//             <div>
//               <p><strong>Current Price:</strong> ₹{data.current_price}</p>
//               <p><strong>Forecast Period:</strong> {data.dates?.length} months</p>
//             </div>
//           </div>

//           <h5 className="mt-4 mb-3">12-Month Forecast</h5>
//           <div style={{ height: "320px" }}>
//             <Line
//               data={{
//                 labels: data.dates,
//                 datasets: [
//                   {
//                     label: "Predicted Price (₹)",
//                     data: data.predictions,
//                     fill: true,
//                     borderColor: "#355F25",
//                     backgroundColor: "rgba(53, 95, 37, 0.2)",
//                   },
//                 ],
//               }}
//               options={{
//                 responsive: true,
//                 plugins: {
//                   legend: { display: true, position: "top" },
//                   tooltip: {
//                     backgroundColor: "rgba(0,0,0,0.8)",
//                     padding: 10,
//                     titleColor: "#fff",
//                     bodyColor: "#fff",
//                     displayColors: false,
//                   }
//                 },
//                 animation: {
//                   duration: 600
//                 }
//               }}
//             />
//           </div>
//         </>
//       ) : (
//         <p>Failed to load data for {cropName}</p>
//       )}
//     </div>
//   );
// };

// export default CropPriceDetail;




import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
// import { useParams } from "react-router-dom";
import axios from "axios";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import "../styles/CropDetails.css";

// Crop images (lowercase keys)
const cropImages = {
  banana: "/assets/banana.jpg",
  bhindi: "/assets/bhindi.jpg",
  brinjal: "/assets/brinjal.jpg",
  cabbage: "/assets/cabbage.jpg",
  cotton: "/assets/cotton(price).jpg",
  "green chilli": "/assets/green-chilli(price).jpg",
  "green gram": "/assets/greengram.jpg",
  groundnut: "/assets/groundnut.jpg",
  jowar: "/assets/jowar.jpg",
  mango: "/assets/mango(price).jpg",
  maize: "/assets/maize.avif",
  orange: "/assets/orange.jpg",
  tomato: "/assets/tomato.jpg",
  turmeric: "/assets/turmeric.jpg",
};

// Format price to 2 decimal places
const formatPrice = (price) => {
  return parseFloat(price).toFixed(2);
};

// Market insights based on price trends
const getMarketInsight = (predictions) => {
  if (!predictions || predictions.length < 2) return "Insufficient data";
  
  const firstPrice = predictions[0];
  const lastPrice = predictions[predictions.length - 1];
  const priceDiff = lastPrice - firstPrice;
  const percentChange = (priceDiff / firstPrice) * 100;
  
  if (percentChange > 5) return "Rising price trend. Consider holding for better profits.";
  if (percentChange < -5) return "Falling price trend. Consider selling early or diversifying.";
  return "Stable price prediction. Market conditions appear steady.";
};

// Calculate price statistics
const getPriceStats = (predictions) => {
  if (!predictions || predictions.length === 0) return { min: 0, max: 0, avg: 0 };
  
  const min = Math.min(...predictions);
  const max = Math.max(...predictions);
  const avg = parseFloat((predictions.reduce((a, b) => a + b, 0) / predictions.length).toFixed(2));
  
  return { min: formatPrice(min), max: formatPrice(max), avg: formatPrice(avg) };
};

const LoadingPulse = () => (
  <div className="loading-pulse">
    <div className="pulse-container">
      <div className="pulse-bubble pulse-bubble-1"></div>
      <div className="pulse-bubble pulse-bubble-2"></div>
      <div className="pulse-bubble pulse-bubble-3"></div>
    </div>
    <div>Analyzing crop data...</div>
  </div>
);

const CropPriceDetail = () => {
  const { cropName } = useParams();
  const navigate = useNavigate(); 
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingTimeout, setLoadingTimeout] = useState(false);
  const [activePeriod, setActivePeriod] = useState('all');

  const lowerCrop = cropName?.toLowerCase();

  const handleGoBack = () => {
    navigate(-1); // Adjust this path to match your route for CropPrices page
  };

  const fetchPriceData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Set a timeout to show loading state for minimum time
      const timeoutId = setTimeout(() => {
        setLoadingTimeout(true);
      }, 800);

      const response = await axios.post("http://localhost:5000/predict", {
        crop: lowerCrop,
      });
      
      // Format prices to 2 decimal places
      const formattedData = {
        ...response.data,
        current_price: formatPrice(response.data.current_price),
        predictions: response.data.predictions.map(price => parseFloat(formatPrice(price)))
      };
      
      setData(formattedData);
      clearTimeout(timeoutId);
      
    } catch (error) {
      console.error("Error fetching crop data:", error);
      setError("Failed to load prediction data. Please try again.");
    } finally {
      // Always set loading to false
      setLoading(false);
      setLoadingTimeout(false);
    }
  }, [lowerCrop]);

  useEffect(() => {
    fetchPriceData();
    
    // Clean up any pending timeouts on unmount
    return () => {
      setLoadingTimeout(false);
    };
  }, [fetchPriceData]);

  // Filtering data based on active period
  const getFilteredData = () => {
    if (!data) return { dates: [], predictions: [] };
    
    if (activePeriod === 'all') return { dates: data.dates, predictions: data.predictions };
    
    const months = activePeriod === '3m' ? 3 : activePeriod === '6m' ? 6 : 12;
    return {
      dates: data.dates.slice(0, months),
      predictions: data.predictions.slice(0, months)
    };
  };

  const filteredData = getFilteredData();
  const priceStats = getPriceStats(data?.predictions);
  const marketInsight = getMarketInsight(data?.predictions);

  // Determine if we should show the loading state
  const showLoading = loading || loadingTimeout;

  return (
    <div className="container my-4 crop-detail-page">
      <div className="row">
      <div className="col-12 mb-3">
        <button 
          onClick={handleGoBack} 
          className="btn btn-outline-secondary back-button"
        >
          <i className="bi bi-arrow-left"></i> Back to Crops
        </button>
      </div>
      
        <div className="col-12">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h2 className="card-title mb-3 text-capitalize">{cropName} Price Forecast</h2>
              
              {error && <div className="alert alert-danger">{error}</div>}

              {showLoading ? (
                <div className="prediction-loading-container">
                  <LoadingPulse />
                </div>
              ) : data ? (
                <>
                  <div className="row mb-4">
  <div className="col-lg-4 mb-4">
    <div className="crop-image-container text-center">
      <img
        src={cropImages[lowerCrop] || "/assets/default.png"}
        alt={cropName}
        className="crop-detail-image"
        style={{ width: "280px", height: "280px", maxWidth: "100%" }}
      />
    </div>
  </div>
  <div className="col-lg-4">
    <div className="stat-card current-price-card h-100 d-flex flex-column justify-content-center align-items-center p-4">
      <h6 className="text-uppercase mb-3">Current Price</h6>
      <h3 className="display-6 mb-0">₹{data.current_price}</h3>
    </div>
  </div>
  <div className="col-lg-4">
    <div className="row h-100">
      <div className="col-12 mb-3" style={{ height: "calc(50% - 0.75rem)" }}>
        <div className="stat-card highest-price-card h-100 d-flex flex-column justify-content-center align-items-center">
          <h6 className="text-uppercase mb-1">Highest Price</h6>
          <h4 className="mb-0">₹{priceStats.max}</h4>
        </div>
      </div>
      <div className="col-12" style={{ height: "calc(50% - 0.75rem)" }}>
        <div className="stat-card lowest-price-card h-100 d-flex flex-column justify-content-center align-items-center">
          <h6 className="text-uppercase mb-1">Lowest Price</h6>
          <h4 className="mb-0">₹{priceStats.min}</h4>
        </div>
      </div>
    </div>
  </div>
</div>

                  <div className="row mb-4">
                    <div className="col-12">
                      <div className="alert alert-info">
                        <h6 className="mb-1"><i className="bi bi-lightbulb"></i> Market Insight</h6>
                        <p className="mb-0">{marketInsight}</p>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-8">
                      <div className="card shadow-sm mb-4">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Price Forecast Chart</h5>
                            <div className="btn-group">
                              <button 
                                className={`btn btn-sm ${activePeriod === '3m' ? 'btn-success' : 'btn-outline-success'}`}
                                onClick={() => setActivePeriod('3m')}
                              >
                                3 Months
                              </button>
                              <button 
                                className={`btn btn-sm ${activePeriod === '6m' ? 'btn-success' : 'btn-outline-success'}`}
                                onClick={() => setActivePeriod('6m')}
                              >
                                6 Months
                              </button>
                              <button 
                                className={`btn btn-sm ${activePeriod === 'all' ? 'btn-success' : 'btn-outline-success'}`}
                                onClick={() => setActivePeriod('all')}
                              >
                                All
                              </button>
                            </div>
                          </div>
                          <div style={{ height: "320px" }}>
                            <Line
                              data={{
                                labels: filteredData.dates,
                                datasets: [
                                  {
                                    label: "Predicted Price (₹)",
                                    data: filteredData.predictions,
                                    fill: true,
                                    borderColor: "#355F25",
                                    backgroundColor: "rgba(53, 95, 37, 0.2)",
                                    tension: 0.3,
                                  },
                                ],
                              }}
                              options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                  legend: { display: true, position: "top" },
                                  tooltip: {
                                    backgroundColor: "rgba(0,0,0,0.8)",
                                    padding: 10,
                                    titleColor: "#fff",
                                    bodyColor: "#fff",
                                    displayColors: false,
                                    callbacks: {
                                      label: function(context) {
                                        return `Price: ₹${formatPrice(context.raw)}`;
                                      }
                                    }
                                  }
                                },
                                scales: {
                                  y: {
                                    ticks: {
                                      callback: function(value) {
                                        return '₹' + formatPrice(value);
                                      }
                                    }
                                  }
                                },
                                animation: {
                                  duration: 600
                                }
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="card shadow-sm mb-4">
                        <div className="card-body">
                          <h5 className="mb-3">Monthly Price Forecast</h5>
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead className="table-light">
                                <tr>
                                  <th>Month</th>
                                  <th>Price (₹)</th>
                                  <th>Change</th>
                                </tr>
                              </thead>
                              <tbody>
                                {data.dates.map((date, index) => {
                                  const prevPrice = index > 0 ? data.predictions[index - 1] : parseFloat(data.current_price);
                                  const currentPrice = data.predictions[index];
                                  const change = currentPrice - prevPrice;
                                  const changePercent = ((change / prevPrice) * 100).toFixed(1);
                                  
                                  return (
                                    <tr key={index}>
                                      <td>{date}</td>
                                      <td>₹{formatPrice(currentPrice)}</td>
                                      <td className={change >= 0 ? 'text-success' : 'text-danger'}>
                                        {change >= 0 ? '+' : ''}{changePercent}%
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-12">
                      <div className="card shadow-sm">
                        <div className="card-body">
                          <h5 className="mb-3">Price Analysis Summary</h5>
                          <div className="row">
                            <div className="col-md-4">
                              <div className="card mb-3 bg-light">
                                <div className="card-body text-center">
                                  <h6 className="card-subtitle mb-2 text-muted">Average Price</h6>
                                  <h3 className="card-title">₹{priceStats.avg}</h3>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-4">
                              <div className="card mb-3 bg-light">
                                <div className="card-body text-center">
                                  <h6 className="card-subtitle mb-2 text-muted">Price Volatility</h6>
                                  <h3 className="card-title">
                                    {((parseFloat(priceStats.max) - parseFloat(priceStats.min)) / parseFloat(priceStats.avg) * 100).toFixed(1)}%
                                  </h3>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-4">
                              <div className="card mb-3 bg-light">
                                <div className="card-body text-center">
                                  <h6 className="card-subtitle mb-2 text-muted">Forecasted Trend</h6>
                                  <h3 className="card-title">
                                    {data.predictions[0] < data.predictions[data.predictions.length - 1] ? 
                                      <span className="text-success">Rising</span> : 
                                      <span className="text-danger">Falling</span>
                                    }
                                  </h3>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <p>Failed to load data for {cropName}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropPriceDetail;