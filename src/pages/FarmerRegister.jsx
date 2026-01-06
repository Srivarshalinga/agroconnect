// import React, { useState } from "react";
// import { Form, Button, Container, Row, Col, Card, Alert } from "react-bootstrap";
// import { FaUser, FaLock, FaPhone, FaMapMarkerAlt, FaGlobe, FaPencilAlt, FaUniversity, FaFileUpload } from "react-icons/fa";
// import "../styles/FarmerRegister.css";  

// const FarmerRegistration = () => {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     phoneNumber: "",
//     address: "",
//     state: "Telangana",  
//     district: "Warangal", 
//     marketName: "", 
//     panNumber: "",
//     bankAccount: "",
//     password: "",
//     confirmPassword: "",
//     certificate: null, 
//   });

//   const [errors, setErrors] = useState({});
//   const [successMessage, setSuccessMessage] = useState("");

//   const marketNames = [
//     "Cherial", "Dornakal", "Excise Colony,RBZ", "Ghanpur", "Hanmarkonda(Rythu Bazar)",
//     "Jangaon", "Kesamudram", "Kodakandal", "Mahabubabad", "Mulugu",
//     "Narsampet", "Narsampet(Nekonda)", "Parkal", "Pochamma Maidan,RBZ",
//     "Railway Over Bridge./Fatima,RBZ", "Thorrur", "Warangal", "Wardhannapet"
//   ];

//   // Handle input change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Handle file upload
//   const handleFileChange = (e) => {
//     setFormData({ ...formData, certificate: e.target.files[0] });
//   };

//   // Validate inputs
//   const validateForm = () => {
//     let newErrors = {};
//     if (!formData.fullName) newErrors.fullName = "Full Name is required";
//     if (!formData.phoneNumber.match(/^\d{10}$/)) newErrors.phoneNumber = "Enter a valid 10-digit phone number";
//     if (!formData.address) newErrors.address = "Address is required";
//     if (!formData.marketName) newErrors.marketName = "Please select a market name";
//     if (!formData.panNumber.match(/^[A-Z0-9]{10}$/)) newErrors.panNumber = "Enter a valid 10-character PAN number";
//     if (!formData.bankAccount.match(/^\d{9,18}$/)) newErrors.bankAccount = "Enter a valid bank account number (9-18 digits)";
//     if (!formData.password || formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
//     if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSuccessMessage("");

//     if (validateForm()) {
//       setSuccessMessage("Registration successful!");
//       console.log("Form Submitted Successfully!", formData);
//       // Proceed with API call or form submission logic here
//     }
//   };

//   return (
//     <Container className="farmer-registration-container">
//       <Row className="justify-content-center">
//         <Col md={12}>
//           <Card className="registration-card">
//             <Card.Body>
//               <h2 className="form-title text-center">Farmer Registration</h2>
//               {successMessage && <Alert variant="success">{successMessage}</Alert>}
//               <Form onSubmit={handleSubmit}>
//                 <Form.Group className="mb-3">
//                   <Form.Label><FaUser /> Full Name</Form.Label>
//                   <Form.Control type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter Your Name" isInvalid={!!errors.fullName} />
//                   <Form.Control.Feedback type="invalid">{errors.fullName}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaPhone /> Phone Number</Form.Label>
//                   <Form.Control type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Phone Number" isInvalid={!!errors.phoneNumber} />
//                   <Form.Control.Feedback type="invalid">{errors.phoneNumber}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaMapMarkerAlt /> Present Address</Form.Label>
//                   <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} placeholder="Address" isInvalid={!!errors.address} />
//                   <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaGlobe /> Market Name</Form.Label>
//                   <Form.Control as="select" name="marketName" value={formData.marketName} onChange={handleChange} isInvalid={!!errors.marketName}>
//                     <option value="">-- Select Market --</option>
//                     {marketNames.map((market, index) => (
//                       <option key={index} value={market}>{market}</option>
//                     ))}
//                   </Form.Control>
//                   <Form.Control.Feedback type="invalid">{errors.marketName}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaPencilAlt /> PAN No.</Form.Label>
//                   <Form.Control type="text" name="panNumber" value={formData.panNumber} onChange={handleChange} placeholder="PAN Number" isInvalid={!!errors.panNumber} />
//                   <Form.Control.Feedback type="invalid">{errors.panNumber}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaUniversity /> Bank Account No.</Form.Label>
//                   <Form.Control type="text" name="bankAccount" value={formData.bankAccount} onChange={handleChange} placeholder="Bank Account Number" isInvalid={!!errors.bankAccount} />
//                   <Form.Control.Feedback type="invalid">{errors.bankAccount}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaFileUpload /> Certificate of Being a Farmer</Form.Label>
//                   <Form.Control type="file" name="certificate" onChange={handleFileChange} />
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaLock /> Password</Form.Label>
//                   <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" isInvalid={!!errors.password} />
//                   <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><FaLock /> Confirm Password</Form.Label>
//                   <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" isInvalid={!!errors.confirmPassword} />
//                   <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
//                 </Form.Group>

//                 <Button className="btn-success register-button w-100" type="submit">
//                   Register
//                 </Button>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default FarmerRegistration;


// FarmerRegistration.jsx
import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaUser, FaLock, FaPhone, FaMapMarkerAlt,
  FaEnvelope, FaTractor, FaIdCard
} from "react-icons/fa";
import "../styles/BuyerRegister.css";

const FarmerRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    address: "",
    farmName: "",
    landArea: "",
    password: "",
    confirmPassword: "",
    tradeLicense: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "tradeLicense") {
      setFormData({ ...formData, tradeLicense: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const farmerData = {
      fullName: formData.fullName,
      phoneNumber: formData.phoneNumber,
      email: formData.email,
      address: formData.address,
      farmName: formData.farmName,
      landArea: formData.landArea,
      password: formData.password,
      certificateName: formData.tradeLicense ? formData.tradeLicense.name : "N/A",
    };

    localStorage.setItem("farmer", JSON.stringify(farmerData));
    alert("Farmer Registered Successfully!");
    navigate("/login/farmer");
  };

  return (
    <Container className="buyer-registration-container">
      <Row className="justify-content-center">
        <Col md={12}>
          <Card className="registration-card">
            <Card.Body>
              <h2 className="form-title text-center">Farmer Registration 🌱</h2>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label><FaUser /> Full Name</Form.Label>
                  <Form.Control type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><FaPhone /> Phone Number</Form.Label>
                  <Form.Control type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><FaEnvelope /> Email</Form.Label>
                  <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><FaMapMarkerAlt /> Address</Form.Label>
                  <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><FaTractor /> Farm Name</Form.Label>
                  <Form.Control type="text" name="farmName" value={formData.farmName} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Land Area (in acres)</Form.Label>
                  <Form.Control type="text" name="landArea" value={formData.landArea} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="form-label"><FaIdCard /> Farmer certificate</Form.Label>
                  <Form.Control type="file" name="tradeLicense" onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><FaLock /> Password</Form.Label>
                  <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><FaLock /> Confirm Password</Form.Label>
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

export default FarmerRegistration;
