import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaHome, FaLeaf, FaExchangeAlt, FaChartLine } from "react-icons/fa";
import "../styles/farmerDashboard.css";

const BottomNavbar = () => {
  return (
    <Container fluid className="bottom-navbar mt-3">
      <Row className="text-center">
        <Col md={3}>
          <Link to="/farmer/dashboard" className="bottom-nav-item">
            <FaHome /> Home <br></br>
            ( హోమ్ )
          </Link>
        </Col>
        <Col md={3}>
          <Link to="/farmer/products" className="bottom-nav-item">
            <FaLeaf /> My Products <br></br>( నా ఉత్పత్తులు )
          </Link>
        </Col>
        <Col md={3}>
          <Link to="/farmer/transactions" className="bottom-nav-item">
            <FaExchangeAlt /> Transactions <br></br>( లావాదేవీలు )
          </Link>
        </Col>
        <Col md={3}>
          <Link to="/farmer/cropPrices" className="bottom-nav-item">
            <FaChartLine /> Price Predictions <br></br> ( ధరల అంచనాలు )
          </Link>
        </Col>
      </Row>
      <hr/>
    </Container>
  );
};

export default BottomNavbar;
