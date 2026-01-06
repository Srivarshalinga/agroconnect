import { useState, useEffect } from "react";
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function CropPricePrediction() {
  const [selectedCrop, setSelectedCrop] = useState('maize');
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const crops = ['maize', 'wheat', 'rice', 'soybean'];

  useEffect(() => {
    setLoading(true);
    
    // In a real application, this would be an API call
    // For demonstration, we'll simulate loading prediction data
    setTimeout(() => {
      const data = generatePredictionData(selectedCrop);
      setPredictions(data);
      setLoading(false);
    }, 500);
  }, [selectedCrop]);

  function generatePredictionData(crop) {
    // Base price differs by crop
    const basePrices = {
      'maize': 180,
      'wheat': 250,
      'rice': 320,
      'soybean': 400
    };
    
    const basePrice = basePrices[crop] || 200;
    
    // Generate 6 months of predictions
    const today = new Date();
    
    return Array.from({ length: 6 }).map((_, i) => {
      const date = new Date(today);
      date.setMonth(today.getMonth() + i + 1);
      
      // Add some variance to predictions
      const variance = Math.sin(i * 0.5) * 20 + (Math.random() - 0.5) * 15;
      const trendFactor = 1 + (i * 0.015); // slight upward trend
      
      return {
        month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
        price: Math.round(basePrice * trendFactor + variance)
      };
    });
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">Crop Price Predictions</h1>
      
      <div className="mb-4">
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className="block w-full p-2 border border-gray-300 rounded"
        >
          {crops.map(crop => (
            <option key={crop} value={crop}>
              {crop.charAt(0).toUpperCase() + crop.slice(1)}
            </option>
          ))}
        </select>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p>Loading predictions...</p>
        </div>
      ) : (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">
            Price Predictions for {selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)}
          </h2>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictions} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#8884d8" 
                  activeDot={{ r: 8 }} 
                  name="Predicted Price"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6">
            <h3 className="font-medium mb-2">Predicted Prices (Next 6 Months)</h3>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2 text-left">Month</th>
                  <th className="border p-2 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((pred, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                    <td className="border p-2">{pred.month}</td>
                    <td className="border p-2 text-right">${pred.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}