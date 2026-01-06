import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaUser, FaEnvelope, FaMapMarkerAlt, FaBuilding, FaIdCard, FaUniversity } from "react-icons/fa";
import "../styles/BuyerProfile.css"; // Create this file for styling

const BuyerProfile = () => {
  const [buyer, setBuyer] = useState({});

  useEffect(() => {
    const storedBuyer = JSON.parse(localStorage.getItem("buyer"));
    if (storedBuyer) {
      setBuyer(storedBuyer);
    }
  }, []);

  return (
    <Container className="buyer-profile mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow p-4">
            <Card.Body>
              <h3 className="text-center mb-4">👤 Buyer Profile</h3>

              <p><FaUser /> <strong>Name:</strong> {buyer.fullName || "N/A"}</p>
              <p><FaEnvelope /> <strong>Email:</strong> {buyer.email || "N/A"}</p>
              <p><FaMapMarkerAlt /> <strong>Address:</strong> {buyer.address || "N/A"}</p>
              <p><FaBuilding /> <strong>Company:</strong> {buyer.companyName || "N/A"}</p>
              <p><FaIdCard /> <strong>PAN Number:</strong> {buyer.panNumber || "N/A"}</p>
              <p><FaUniversity /> <strong>Bank Account:</strong> {buyer.bankAccount || "N/A"}</p>

              <div className="text-center mt-4">
                <Button variant="warning">Edit Profile</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BuyerProfile;
