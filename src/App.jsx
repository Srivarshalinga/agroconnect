// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import LoginSelection from "./pages/LoginSelection";
// import Register from "./pages/Register";
// import FarmerRegister from "./pages/FarmerRegister";
// import BuyerRegister from "./pages/BuyerRegister";
// import FarmerDashboard from "./pages/FarmerDashboard";
// import AddProducts from "./pages/AddProducts";
// import FarmerProducts from "./pages/FarmerProducts";
// import ProductDetails from "./pages/ProductDetails";
// import BuyerDashboard from "./pages/BuyerDashboard";
// import Cart from "./pages/Cart";

// import BuyerLayout from "./components/BuyerLayout";
// import NormalLayout from "./components/NormalLayout";
// import FarmerLayout from "./components/FarmerLayout";

// import PricePrediction from "./pages/PricePrediction";
// import CropDetails from "./pages/CropDetails";

// import AuthProvider from "./context/AuthContext";

// import "./App.css";
// // import ScrollToTop from "./pages/ScrollToTop"

// function App() {
//   return (
//     <AuthProvider>
//       <Router>
//       {/* <ScrollToTop />  */}
//         <Routes>
//           {/* ✅ General Pages */}
//           <Route path="/" element={<NormalLayout />}>
//             <Route index element={<Home />} />
//             <Route path="login" element={<LoginSelection />} />
//             <Route path="login/:userType" element={<Login />} />
//             <Route path="register" element={<Register />} />
//             <Route path="register/farmer" element={<FarmerRegister />} />
//             <Route path="register/buyer" element={<BuyerRegister />} />
//           </Route>

//           {/* ✅ Farmer Dashboard Routes */}
//           <Route path="/farmer" element={<FarmerLayout />}>
//             <Route path="dashboard" element={<FarmerDashboard />} />
//             <Route path="products" element={<FarmerProducts />} />
//             <Route path="products/:id" element={<ProductDetails />} />
//             <Route path="price-prediction" element={<PricePrediction />} />
//             <Route path="price-prediction/:cropName" element={<CropDetails />} />
//           </Route>

//           {/* ✅ Buyer Dashboard Routes */}
//           <Route path="/buyer" element={<BuyerLayout />}>
//             <Route path="dashboard" element={<BuyerDashboard />} />
//             <Route path="price-prediction" element={<PricePrediction />} />
//             <Route path="price-prediction/:cropName" element={<CropDetails />} />
//             <Route path="cart" element={<Cart />} />
//           </Route>
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;








// // import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// // import Home from "./pages/Home";
// // import Login from "./pages/Login";
// // // import Signup from "./pages/FarmerRegistration";
// // // import Dashboard from "./pages/Dashboard";
// // // import Navbar from "./components/Navbar";
// // // import Footer from "./components/Footer";
// // import LoginSelection from "./pages/LoginSelection";
// // import Register from "./pages/Register";
// // import FarmerRegister from "./pages/FarmerRegister";
// // import BuyerRegister from "./pages/BuyerRegister";
// // import FarmerDashboard from "./pages/FarmerDashboard";
// // import AddProducts from "./pages/AddProducts";
// // import FarmerProducts from "./pages/FarmerProducts";
// // import ProductDetails from "./pages/ProductDetails";
// // import BuyerDashboard from "./pages/BuyerDashboard";

// // import BuyerLayout from "./components/BuyerLayout";
// // // import BuyerDashboard from "./pages/BuyerDashboard";
// // // import BuyerLogin from "./pages/BuyerLogin";
// // // import BuyerRegister from "./pages/BuyerRegister";

// // import AuthProvider from "./context/AuthContext";


// // import NormalLayout from "./components/NormalLayout";  // ✅ Layout for Home, Login, Register
// // import FarmerLayout from "./components/FarmerLayout"; // ✅ Layout for Farmer Pages

// // import PricePrediction from "./pages/PricePrediction";
// // import CropDetails from "./pages/CropDetails"; 

// // import "./App.css";


// // // // Separate function to conditionally render Navbar
// // function App() {
// //   //   const location = useLocation();

// //   //   // Hide Navbar for dashboard pages
// //   //   const hideNavbar = location.pathname.startsWith("/farmer/dashboard");

// //   return (
// //     // <>
// //     //   <div className="main-container">
// //     //     <Routes>
// //     //       <Route path="/" element={<Home />} />
// //     //       {/* <Route path="/login" element={<Login />} /> */}
// //     //       <Route path="/login" element={<LoginSelection />} />
// //     //       <Route path="/login/:userType" element={<Login />} />
// //     //       <Route path="/register" element={<Register />} />
// //     //       <Route path="/register/farmer" element={<FarmerRegister />} />
// //     //       <Route path="/register/buyer" element={<BuyerRegister />} />
// //     //       <Route path="/farmer/dashboard" element={<FarmerDashboard />}>
// //     //         <Route path="products" element={<AddProducts />} />
// //     //       </Route>
// //     //     </Routes>
// //     //   </div>
// //     //   <Footer />
// //     // </>

// //     <AuthProvider>
// //       <Router>
// //         <Routes>
// //           {/* ✅ General Pages with Normal Navbar & Footer */}
// //           <Route path="/" element={<NormalLayout />}>
// //             <Route index element={<Home />} />
// //             <Route path="login" element={<LoginSelection />} />
// //             <Route path="login/:userType" element={<Login />} />
// //             <Route path="register" element={<Register />} />
// //             <Route path="register/farmer" element={<FarmerRegister />} />
// //             <Route path="register/buyer" element={<BuyerRegister />} />
// //           </Route>

// //           {/* ✅ Farmer Pages with Farmer Navbar & Bottom Navigation */}
// //           <Route path="/farmer" element={<FarmerLayout />}>
// //             <Route path="dashboard" element={<FarmerDashboard />} />
// //             <Route path="products" element={<FarmerProducts />} />
// //             <Route path="products/:id" element={<ProductDetails />} />
// //             <Route path="price-prediction" element={<PricePrediction />} />
// //             <Route path="price-prediction/:cropName" element={<CropDetails />} />
// //             {/* You can add more farmer-related pages here */}
// //           </Route>
// //           {/* <Route path="/buyer" element={<BuyerLayout />}>
// //           <Route path="dashboard" element={<BuyerDashboard />} />
// //         </Route> */}

// //           <Route path="/buyer" element={<BuyerLayout />}>
// //             <Route path="dashboard" element={<BuyerDashboard />} />
// //             {/* <Route path="login" element={<BuyerLogin />} /> */}
// //             <Route path="register" element={<BuyerRegister />} />
// //             <Route path="price-prediction" element={<PricePrediction />} />
// //             <Route path="price-prediction/:cropName" element={<CropDetails />} />
// //           </Route>
          
// //         </Routes>
// //       </Router>
// //     </AuthProvider>
// //   );
// // }

// // export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import LoginSelection from "./pages/LoginSelection";
import Register from "./pages/Register";
import FarmerRegister from "./pages/FarmerRegister";
import BuyerRegister from "./pages/BuyerRegister";
import FarmerDashboard from "./pages/FarmerDashboard";
import AddProducts from "./pages/AddProducts";
import FarmerProducts from "./pages/FarmerProducts";
import ProductDetails from "./pages/ProductDetails";
import BuyerDashboard from "./pages/BuyerDashboard";
import Cart from "./pages/Cart";
import FarmerTransaction from "./pages/FarmerTransaction"; // Add this import
import BuyerTransaction from "./pages/BuyerTransaction"; // Add this import

import BuyerLayout from "./components/BuyerLayout";
import NormalLayout from "./components/NormalLayout";
import FarmerLayout from "./components/FarmerLayout";

import PricePrediction from "./pages/PricePrediction";
import CropPrices from "./pages/CropPrices";
import CropPriceDetails from "./pages/CropPriceDetails";
import BuyerProfile from "./pages/BuyerProfile";
import FarmerProfile from "./pages/FarmerProfile";

import AuthProvider from "./context/AuthContext";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* <Route path="/" element={<Home />} /> */}

          {/* ✅ General Pages */}
          <Route path="/" element={<NormalLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<LoginSelection />} />
            <Route path="login/:userType" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="register/farmer" element={<FarmerRegister />} />
            <Route path="register/buyer" element={<BuyerRegister />} />
          </Route>

          {/* ✅ Farmer Dashboard Routes */}
          <Route path="/farmer" element={<FarmerLayout />}>
            <Route path="dashboard" element={<FarmerDashboard />} />
            <Route path="products" element={<FarmerProducts />} />
            <Route path="products/:productId" element={<ProductDetails />} />
            <Route path="cropPrices" element={<CropPrices />} />
            <Route path="cropPrices/:cropName" element={<CropPriceDetails />} />
            <Route path="profile" element={<FarmerProfile />} />
            <Route path="transactions" element={<FarmerTransaction />} /> {/* Add this route */}
          </Route>

          {/* ✅ Buyer Dashboard Routes */}
          <Route path="/buyer" element={<BuyerLayout />}>
            <Route path="dashboard" element={<BuyerDashboard />} />
            <Route path="cropPrices" element={<CropPrices />} />
            <Route path="cropPrices/:cropName" element={<CropPriceDetails />} />
            <Route path="cart" element={<Cart />} />
            <Route path="profile" element={<BuyerProfile />} />
            <Route path="buyerTransaction" element={<BuyerTransaction />} /> {/* Add this route */}
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;








// import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// // import Signup from "./pages/FarmerRegistration";
// // import Dashboard from "./pages/Dashboard";
// // import Navbar from "./components/Navbar";
// // import Footer from "./components/Footer";
// import LoginSelection from "./pages/LoginSelection";
// import Register from "./pages/Register";
// import FarmerRegister from "./pages/FarmerRegister";
// import BuyerRegister from "./pages/BuyerRegister";
// import FarmerDashboard from "./pages/FarmerDashboard";
// import AddProducts from "./pages/AddProducts";
// import FarmerProducts from "./pages/FarmerProducts";
// import ProductDetails from "./pages/ProductDetails";
// import BuyerDashboard from "./pages/BuyerDashboard";

// import BuyerLayout from "./components/BuyerLayout";
// // import BuyerDashboard from "./pages/BuyerDashboard";
// // import BuyerLogin from "./pages/BuyerLogin";
// // import BuyerRegister from "./pages/BuyerRegister";

// import AuthProvider from "./context/AuthContext";


// import NormalLayout from "./components/NormalLayout";  // ✅ Layout for Home, Login, Register
// import FarmerLayout from "./components/FarmerLayout"; // ✅ Layout for Farmer Pages

// import PricePrediction from "./pages/PricePrediction";
// import CropDetails from "./pages/CropDetails"; 

// import "./App.css";


// // // Separate function to conditionally render Navbar
// function App() {
//   //   const location = useLocation();

//   //   // Hide Navbar for dashboard pages
//   //   const hideNavbar = location.pathname.startsWith("/farmer/dashboard");

//   return (
//     // <>
//     //   <div className="main-container">
//     //     <Routes>
//     //       <Route path="/" element={<Home />} />
//     //       {/* <Route path="/login" element={<Login />} /> */}
//     //       <Route path="/login" element={<LoginSelection />} />
//     //       <Route path="/login/:userType" element={<Login />} />
//     //       <Route path="/register" element={<Register />} />
//     //       <Route path="/register/farmer" element={<FarmerRegister />} />
//     //       <Route path="/register/buyer" element={<BuyerRegister />} />
//     //       <Route path="/farmer/dashboard" element={<FarmerDashboard />}>
//     //         <Route path="products" element={<AddProducts />} />
//     //       </Route>
//     //     </Routes>
//     //   </div>
//     //   <Footer />
//     // </>

//     <AuthProvider>
//       <Router>
//         <Routes>
//           {/* ✅ General Pages with Normal Navbar & Footer */}
//           <Route path="/" element={<NormalLayout />}>
//             <Route index element={<Home />} />
//             <Route path="login" element={<LoginSelection />} />
//             <Route path="login/:userType" element={<Login />} />
//             <Route path="register" element={<Register />} />
//             <Route path="register/farmer" element={<FarmerRegister />} />
//             <Route path="register/buyer" element={<BuyerRegister />} />
//           </Route>

//           {/* ✅ Farmer Pages with Farmer Navbar & Bottom Navigation */}
//           <Route path="/farmer" element={<FarmerLayout />}>
//             <Route path="dashboard" element={<FarmerDashboard />} />
//             <Route path="products" element={<FarmerProducts />} />
//             <Route path="products/:id" element={<ProductDetails />} />
//             <Route path="price-prediction" element={<PricePrediction />} />
//             <Route path="price-prediction/:cropName" element={<CropDetails />} />
//             {/* You can add more farmer-related pages here */}
//           </Route>
//           {/* <Route path="/buyer" element={<BuyerLayout />}>
//           <Route path="dashboard" element={<BuyerDashboard />} />
//         </Route> */}

//           <Route path="/buyer" element={<BuyerLayout />}>
//             <Route path="dashboard" element={<BuyerDashboard />} />
//             {/* <Route path="login" element={<BuyerLogin />} /> */}
//             <Route path="register" element={<BuyerRegister />} />
//             <Route path="price-prediction" element={<PricePrediction />} />
//             <Route path="price-prediction/:cropName" element={<CropDetails />} />
//           </Route>
          
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }

// export default App;
