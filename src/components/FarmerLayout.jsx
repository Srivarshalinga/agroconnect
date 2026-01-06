import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import FarmerNavbar from "./FarmerNavbar";
import BottomNavbar from "./BottomNavbar";
import Footer from "./Footer";
import { Container, Carousel } from "react-bootstrap";

const FarmerLayout = () => {
  const location = useLocation();
  const hideCarousel = location.pathname !== "/farmer/dashboard"; // Carousel only on dashboard

  // ✅ Fetch Farmer's Name (assuming stored in localStorage after login)
  const farmerName = localStorage.getItem("farmerName") || "Farmer"; // Default: "Farmer"

  return (
    <>
      {/* ✅ Top Navbar */}
      <FarmerNavbar />

      {/* ✅ Bottom Navigation */}
      <BottomNavbar />

      {/* ✅ Welcome Message (Only on Dashboard) */}
      {hideCarousel === false && (
        <Container className="mt-4 text-center">
          <h2 className="welcome-text">Welcome, {farmerName}! 👨‍🌾</h2>
        </Container>
      )}

      {/* ✅ Carousel Section (Only on Dashboard) */}
      {hideCarousel === false && (
        <Container className="mt-3">
          <Carousel>
            <Carousel.Item>
              <img className="d-block w-100" src="/assets/farmer-carousel-1.jpg" alt="First slide" />
              <Carousel.Caption>
                <h3>Fresh Farm Products</h3>
                <p>Get the best quality directly from farmers.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/assets/farmer-carousel-2.jpg" alt="Second slide" />
              <Carousel.Caption>
                <h3>Smart Agriculture</h3>
                <p>Use AI to get price predictions and improve yield.</p>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <img className="d-block w-100" src="/assets/farmer-carousel-3.jpg" alt="Third slide" />
              <Carousel.Caption>
                <h3>Connect with Buyers</h3>
                <p>Sell your crops at the best prices.</p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Container>
      )}

      {/* ✅ Dynamic Page Content (Below Navbar) */}
      <Container className="mt-4">
        <Outlet />
      </Container>

      {/* ✅ Footer is always present */}
      <Footer />
    </>
  );
};

export default FarmerLayout;
