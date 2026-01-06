// import React from "react";
// import { Container, Row, Col, Card } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import "../styles/farmerDashboard.css"; // Create this file for styling

// const FarmerDashboard = () => {
//   return (
//     <div className="farmer-dashboard">
//       <div className="dashboard-navbar">
//         <h2 className="logo">AGROCONNECT</h2>
//         <nav>
//           <Link to="/">🏡 Home</Link>
//           <Link to="/farmer/products">🌿 My Products</Link>
//           <Link to="/farmer/transactions">🔄 My Transactions</Link>
//           <Link to="/crop-prices">📈 Price Predictions</Link>
//         </nav>
//         <div className="settings">⚙️ Settings</div>
//       </div>

//       <Container className="dashboard-content">
//         <h3>Welcome, Farmer!</h3>
//         <Card className="image-card">
//           <Card.Img src="/assets/farm-produce.jpg" alt="Farm Produce" />
//         </Card>
//       </Container>
//     </div>
//   );
// };

// export default FarmerDashboard;


// import React from "react";
// import { Navbar, Nav, Container, Row, Col, Card } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { FaHome, FaLeaf, FaExchangeAlt, FaChartLine } from "react-icons/fa";
// import "../styles/farmerDashboard.css";

// const FarmerDashboard = () => {
//   return (
//     <>
//       {/* Dashboard Navbar */}
//       <Navbar bg="dark" variant="dark" expand="lg" className="dashboard-navbar">
//         <Container>
//           <Navbar.Brand as={Link} to="/">AGROCONNECT</Navbar.Brand>
//           <Navbar.Toggle aria-controls="basic-navbar-nav" />
//           <Navbar.Collapse id="basic-navbar-nav">
//             <Nav className="ms-auto">
//               <Nav.Link as={Link} to="/farmer/dashboard"><FaHome /> Home</Nav.Link>
//               <Nav.Link as={Link} to="/farmer/products"><FaLeaf /> My Products</Nav.Link>
//               <Nav.Link as={Link} to="/farmer/transactions"><FaExchangeAlt /> My Transactions</Nav.Link>
//               <Nav.Link as={Link} to="/farmer/price-predictions"><FaChartLine /> Price Predictions</Nav.Link>
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>

//       {/* Main Dashboard Content */}
//       <Container fluid className="dashboard-container mt-4">
//         <Row>
//           <Col md={12} className="text-center">
//             <h2 className="dashboard-title">Welcome, Farmer!</h2>
//           </Col>
//         </Row>

//         {/* Main Dashboard Layout */}
//         <Row className="mt-4">
//           {/* Left Side - Image Section */}
//           <Col md={4}>
//             <Card className="dashboard-card">
//               <Card.Img variant="top" src="/assets/farm-produce.jpg" alt="Farm Produce" />
//             </Card>
//           </Col>

//           {/* Middle Section - Crop & Transactions */}
//           <Col md={4}>
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h4>My Crops</h4>
//                 <p>Manage and view your listed crops.</p>
//                 <Link to="/farmer/products" className="btn btn-success">View Crops</Link>
//               </Card.Body>
//             </Card>

//             <Card className="dashboard-card text-center mt-3">
//               <Card.Body>
//                 <h4>Transactions</h4>
//                 <p>Check your recent transactions.</p>
//                 <Link to="/farmer/transactions" className="btn btn-success">View Transactions</Link>
//               </Card.Body>
//             </Card>
//           </Col>

//           {/* Right Section - Price Predictions */}
//           <Col md={4}>
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h4>Price Predictions</h4>
//                 <p>See future price trends for your crops.</p>
//                 <Link to="/farmer/price-predictions" className="btn btn-success">Check Prices</Link>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </>
//   );
// };

// export default FarmerDashboard;



// import React from "react";
// import { Outlet } from "react-router-dom";
// import { Navbar, Nav, Container, Row, Col, Carousel } from "react-bootstrap";
// import { Link } from "react-router-dom";
// import { FaHome, FaLeaf, FaExchangeAlt, FaChartLine, FaUser, FaShoppingCart, FaSignOutAlt } from "react-icons/fa";
// import "../styles/farmerDashboard.css";
// import Footer from "../components/Footer";
// import AddProducts from "./AddProducts";

// const FarmerDashboard = () => {
//   return (
//     <>
//       {/* Top Navbar with Profile, Orders, Logout */}
//       <Navbar bg="dark" variant="dark" expand="lg" className="top-navbar">
//         <Container>
//           <Navbar.Brand as={Link} to="/">AGROCONNECT</Navbar.Brand>
//           <Nav className="ms-auto">
//             <Nav.Link as={Link} to="/farmer/profile"><FaUser /> Profile</Nav.Link>
//             <Nav.Link as={Link} to="/farmer/orders"><FaShoppingCart /> Orders</Nav.Link>
//             <Nav.Link as={Link} to="/logout"><FaSignOutAlt /> Logout</Nav.Link>
//           </Nav>
//         </Container>
//       </Navbar>


//       {/* Bottom Navigation Row */}
//       <Container fluid className="bottom-navbar mt-3">
//         <Row className="text-center">
//           <Col md={3}>
//             <Link to="/farmer/dashboard" className="bottom-nav-item">
//               <FaHome /> Home
//             </Link>
//           </Col>
//           <Col md={3}>
//             <Link to="/farmer/products" className="bottom-nav-item">
//               <FaLeaf /> My Products
//             </Link>
//           </Col>
//           <Col md={3}>
//             <Link to="/farmer/transactions" className="bottom-nav-item">
//               <FaExchangeAlt /> My Transactions
//             </Link>
//           </Col>
//           <Col md={3}>
//             <Link to="/farmer/price-predictions" className="bottom-nav-item">
//               <FaChartLine /> Price Predictions
//             </Link>
//           </Col>
//         </Row>
//       </Container>
//       <hr/>

//       {/* ✅ Dynamic Content Section */}
//       <Container className="mt-4">
//         <Outlet />  {/* This will load the Add Product page or any other page dynamically */}
//       </Container>
      
//       {/* Carousel Section Below Bottom Navbar */}
//       <Container className="mt-3">
//         <Carousel>
//           <Carousel.Item>
//             <img className="d-block w-100" src="/assets/carousel1.jpg" alt="First slide" />
//             <Carousel.Caption>
//               <h3>Fresh Farm Products</h3>
//               <p>Get the best quality directly from farmers.</p>
//             </Carousel.Caption>
//           </Carousel.Item>
//           <Carousel.Item>
//             <img className="d-block w-100" src="/assets/carousel2.jpg" alt="Second slide" />
//             <Carousel.Caption>
//               <h3>Smart Agriculture</h3>
//               <p>Use AI to get price predictions and improve yield.</p>
//             </Carousel.Caption>
//           </Carousel.Item>
//           <Carousel.Item>
//             <img className="d-block w-100" src="/assets/carousel3.jpg" alt="Third slide" />
//             <Carousel.Caption>
//               <h3>Connect with Buyers</h3>
//               <p>Sell your crops at the best prices.</p>
//             </Carousel.Caption>
//           </Carousel.Item>
//         </Carousel>
//       </Container>
//     </>
//   );
// };

// export default FarmerDashboard;


import React from "react";

const FarmerDashboard = () => {
  return <h2></h2>;
};

export default FarmerDashboard;

