import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaUser, FaShoppingCart, FaSignOutAlt } from "react-icons/fa";

const FarmerNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="top-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/">AGROCONNECT</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/farmer/profile"><FaUser /> Profile</Nav.Link>
          {/* <Nav.Link as={Link} to="/farmer/orders"><FaShoppingCart /> Orders</Nav.Link> */}
          <Nav.Link as={Link} to="/"><FaSignOutAlt /> Logout</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default FarmerNavbar;
