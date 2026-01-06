
import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaUser, FaLock, FaPhone, FaMapMarkerAlt, FaUniversity,
  FaEnvelope, FaBuilding, FaIdCard
} from "react-icons/fa";
import "../styles/BuyerRegister.css";

const BuyerRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    address: "",
    companyName: "",
    tradeLicense: null,
    panNumber: "",
    bankAccount: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    if (e.target.name === "tradeLicense") {
      setFormData({ ...formData, tradeLicense: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation check
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Save only relevant info to localStorage (you can expand this if needed)
    const buyerData = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      phoneNumber: formData.phoneNumber,
      address: formData.address,
      companyName: formData.companyName,
      panNumber: formData.panNumber,
      bankAccount: formData.bankAccount,
    };
    localStorage.setItem("buyer", JSON.stringify(buyerData));
    alert("Buyer Registered Successfully!");

    navigate("/login/buyer");
  };

  return (
    <Container className="buyer-registration-container">
      <Row className="justify-content-center">
        <Col md={12}>
          <Card className="registration-card">
            <Card.Body>
              <h2 className="form-title text-center">Buyer Registration</h2>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaUser /> Full Name</Form.Label>
                  <Form.Control type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaPhone /> Phone Number</Form.Label>
                  <Form.Control type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaEnvelope /> Email</Form.Label>
                  <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaMapMarkerAlt /> Address</Form.Label>
                  <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaBuilding /> Company Name</Form.Label>
                  <Form.Control type="text" name="companyName" value={formData.companyName} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaIdCard /> Trade License</Form.Label>
                  <Form.Control type="file" name="tradeLicense" onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaIdCard /> PAN Number</Form.Label>
                  <Form.Control type="text" name="panNumber" value={formData.panNumber} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaUniversity /> Bank Account No.</Form.Label>
                  <Form.Control type="text" name="bankAccount" value={formData.bankAccount} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaLock /> Password</Form.Label>
                  <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaLock /> Confirm Password</Form.Label>
                  <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
                </Form.Group>

                <Button className="btn-success register-button w-100" type="submit">
                  Register
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BuyerRegistration;


// import { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// const BuyerRegister = () => {
//   const [buyerData, setBuyerData] = useState({ username: "", email: "", password: "" });
//   const { loginBuyer } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleRegister = (e) => {
//     e.preventDefault();
//     console.log("Buyer Registered:", buyerData);
    
//     // Save buyer data in localStorage
//     localStorage.setItem("buyer", JSON.stringify(buyerData));
    
//     // Update Auth Context
//     loginBuyer(buyerData);
    
//     // Redirect to Buyer Dashboard
//     navigate("/buyer/dashboard");
//   };

//   return (
//     <div>
//       <h2>Buyer Registration</h2>
//       <form onSubmit={handleRegister}>
//         <input type="text" placeholder="Username" required onChange={(e) => setBuyerData({ ...buyerData, username: e.target.value })} />
//         <input type="email" placeholder="Email" required onChange={(e) => setBuyerData({ ...buyerData, email: e.target.value })} />
//         <input type="password" placeholder="Password" required onChange={(e) => setBuyerData({ ...buyerData, password: e.target.value })} />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default BuyerRegister;
