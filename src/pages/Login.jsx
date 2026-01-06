// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Form, Button, Container, Card, Row, Col } from "react-bootstrap";
// import { FaLock, FaUser } from "react-icons/fa";
// import "../styles/login.css";

// const Login = () => {
//   const { userType } = useParams();  // Get user type from URL
//   const navigate = useNavigate();
  
//   const role = userType === "farmer" ? "Farmer" : "Buyer"; // Ensuring correct role assignment

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // const handleLogin = (e) => {
//   //   e.preventDefault();
//   //   console.log("Logging in as:", role, email, password);
//   //   // Backend validation logic here
//   // };

//   // const handleLogin = (e) => {
//   //   e.preventDefault();
  
//   //   // Simulated credentials (Replace this with backend logic later)
//   //   const validFarmer = email === "farmer@example.com" && password === "password";
  
//   //   if (validFarmer) {
//   //     navigate("/dashboard/farmer"); // Redirect to Farmer Dashboard
//   //   } else {
//   //     alert("Invalid credentials! Please try again.");
//   //   }
//   // };


//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Dummy credentials for testing
//     const validEmail = "farmer@example.com";
//     const validPassword = "password123";
//     // console.log("Logging in as:", role, email, password);
//     if (email === validEmail && password === validPassword) {
//     // Simulating successful login
//     if (role === "Farmer") {
//       navigate("/farmer/dashboard"); // Redirect to Farmer Dashboard
//     } else {
//       navigate("/buyer/dashboard"); // If it's a Buyer (Assuming you create a Buyer Dashboard later)
//     }
//   }
//   };
  
  

//   const handleRegisterRedirect = () => {
//     navigate(role === "Farmer" ? "/register/farmer" : "/register/buyer");
//   };

//   return (
//     <div className="login-container">
//       <Container className="d-flex justify-content-center align-items-center min-vh-100 login-bg">
//         <Card className="login-card">
//           <Row className="g-0">
//             {/* Left side - Image */}
//             <Col md={6} className="d-flex align-items-center justify-content-center">
//               <img src="/assets/connecting-farmers.jpg" alt="Farmer Market" className="login-image" />
//             </Col>
//             {/* Right side - Login Form */}
//             <Col md={6} className="p-4">
//               <h2 className="text-center">{role} Login</h2>
//               <Form onSubmit={handleLogin}>
//                 <Form.Group className="mt-4 p-4 pb-2 input-group">
//                   <span className="input-group-text"><FaUser /></span>
//                   <Form.Control
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                 </Form.Group>
//                 <Form.Group className="mt-3 pt-2 p-4 input-group">
//                   <span className="input-group-text"><FaLock /></span>
//                   <Form.Control
//                     type="password"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                 </Form.Group>
//                 <Button className="mt-4 login-btn" variant="success" type="submit">
//                   LOGIN
//                 </Button>
//               </Form>
//               <p className="text-center mt-3">
//                 <a href="/forgot-password">Forgot Username / Password?</a>
//               </p>
//               <p className="text-center mt-2">
//                 Not a user?{" "}
//                 <span
//                   className="register-link"
//                   onClick={handleRegisterRedirect}
//                   style={{ color: "#28a745", cursor: "pointer" }}
//                 >
//                   Register
//                 </span>
//               </p>
//             </Col>
//           </Row>
//         </Card>
//       </Container>
      

//     </div>
//   );
// };

// export default Login;



import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Form, Button, Container, Card, Row, Col } from "react-bootstrap";
import { FaLock, FaUser } from "react-icons/fa";
import "../styles/login.css";

const Login = () => {
  const { userType } = useParams();  // Get user type from URL
  const navigate = useNavigate();
  
  const role = userType === "farmer" ? "Farmer" : "Buyer"; // Set role from URL

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Get user from localStorage based on role
    const userKey = role.toLowerCase(); // "farmer" or "buyer"
    const storedUser = JSON.parse(localStorage.getItem(userKey));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      // Save logged-in user in case you want to use it later
      localStorage.setItem("loggedInUser", JSON.stringify(storedUser));

      // Redirect based on role
      if (role === "Farmer") {
        navigate("/farmer/dashboard");
      } else {
        navigate("/buyer/dashboard");
      }
    } else {
      alert("Invalid credentials!");
    }
  };

  const handleRegisterRedirect = () => {
    navigate(role === "Farmer" ? "/register/farmer" : "/register/buyer");
  };

  return (
    <div className="login-container">
      <Container className="d-flex justify-content-center align-items-center min-vh-100 login-bg">
        <Card className="login-card">
          <Row className="g-0">
            {/* Left side - Image */}
            <Col md={6} className="d-flex align-items-center justify-content-center">
              <img
                src="/assets/connecting-farmers.jpg"
                alt="Farmer Market"
                className="login-image"
              />
            </Col>

            {/* Right side - Login Form */}
            <Col md={6} className="p-4">
              <h2 className="text-center">{role} Login</h2>
              <Form onSubmit={handleLogin}>
                <Form.Group className="mt-4 p-4 pb-2 input-group">
                  <span className="input-group-text">
                    <FaUser />
                  </span>
                  <Form.Control
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mt-3 pt-2 p-4 input-group">
                  <span className="input-group-text">
                    <FaLock />
                  </span>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button className="mt-4 login-btn" variant="success" type="submit">
                  LOGIN
                </Button>
              </Form>

              {/* <p className="text-center mt-3">
                <a href="/forgot-password">Forgot Username / Password?</a>
              </p> */}

              <p className="text-center mt-2">
                Not a user?{" "}
                <span
                  className="register-link"
                  onClick={handleRegisterRedirect}
                  style={{ color: "#28a745", cursor: "pointer" }}
                >
                  Register
                </span>
              </p>
            </Col>
          </Row>
        </Card>
      </Container>
    </div>
  );
};

export default Login;

