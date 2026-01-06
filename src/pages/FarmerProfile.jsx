import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaTractor, FaIdCard, FaLandmark } from "react-icons/fa";
import "../styles/farmerProfile.css"; // Create if not present

const FarmerProfile = () => {
  const [farmer, setFarmer] = useState({});

  useEffect(() => {
    const storedFarmer = JSON.parse(localStorage.getItem("farmer"));
    if (storedFarmer) {
      setFarmer(storedFarmer);
    }
  }, []);

  return (
    <Container className="farmer-profile mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow p-4">
            <Card.Body>
              <h3 className="text-center mb-4">👨‍🌾 Farmer Profile</h3>

              <p><FaUser /> <strong>Name:</strong> {farmer.fullName || "N/A"}</p>
              <p><FaPhone /> <strong>Phone:</strong> {farmer.phoneNumber || "N/A"}</p>
              <p><FaEnvelope /> <strong>Email:</strong> {farmer.email || "N/A"}</p>
              <p><FaMapMarkerAlt /> <strong>Address:</strong> {farmer.address || "N/A"}</p>
              <p><FaTractor /> <strong>Farm Name:</strong> {farmer.farmName || "N/A"}</p>
              <p><FaLandmark /> <strong>Land Area:</strong> {farmer.landArea || "N/A"} acres</p>
              <p><FaIdCard /> <strong>Certificate:</strong> {farmer.certificateName || "N/A"}</p>

              <div className="text-center mt-4">
                <Button variant="success">Edit Profile</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default FarmerProfile;
