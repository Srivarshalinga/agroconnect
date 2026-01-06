// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { Container, Card, Row, Col } from "react-bootstrap";

// const LoginSelection = () => {
//   const navigate = useNavigate();

//   // Navigate to the correct login page
//   const handleLogin = (userType) => {
//     navigate(`/login/${userType}`);
//   };

//   return (
//     <Container className="d-flex justify-content-center align-items-center min-vh-100">
//       <Row>
//         <Col md={6} className="mb-3">
//           <Card className="selection-card" onClick={() => handleLogin("farmer")}>
//             <Card.Body className="text-center">
//               <img src="/images/farmer-icon.png" alt="Farmer" className="selection-img" />
//               <h3>Farmer Login</h3>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col md={6} className="mb-3">
//           <Card className="selection-card" onClick={() => handleLogin("buyer")}>
//             <Card.Body className="text-center">
//               <img src="/images/buyer-icon.png" alt="Buyer" className="selection-img" />
//               <h3>Buyer Login</h3>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default LoginSelection;




import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LoginSelection.css";

const LoginSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="login-selection-container">
      <div className="login-box">
        <h2 className="login-heading">Choose Login Type</h2>
        <div className="login-options">
          <div className="login-card-option" onClick={() => navigate("/login/farmer")}>
            <img src="/assets/farmer-login(new).jpg" alt="Farmer" />
            <h3>Farmer Login</h3>
          </div>
          <div className="login-card-option" onClick={() => navigate("/login/buyer")}>
            <img src="/assets/buyer-registration.jpg" alt="Buyer" />
            <h3>Retailer Login</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSelection;
