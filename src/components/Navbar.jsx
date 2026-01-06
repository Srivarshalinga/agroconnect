
// import { Navbar, Nav, Container } from "react-bootstrap";
// import { Link,useNavigate,useLocation  } from "react-router-dom";


// function CustomNavbar() {
//   // Smooth scroll function
//   const navigate = useNavigate(); 
//   const location = useLocation(); 

//   // const handleScroll = (e, targetId) => {
//   //   e.preventDefault();
//   //   const section = document.getElementById(targetId);
//   //   if (section) {
//   //     section.scrollIntoView({ behavior: "smooth" });
//   //   }
//   // };
//   const handleScroll = (e, targetId) => {
//     e.preventDefault();
//     if (location.pathname !== "/") {
//       // Pass targetId in location state
//       navigate("/", { state: { scrollTo: targetId } });
//     } else {
//       // Already on home, scroll directly
//       const section = document.getElementById(targetId);
//       if (section) {
//         const navbarHeight = document.querySelector(".navbar").offsetHeight;
//         const offsetTop = section.offsetTop - navbarHeight;
//         window.scrollTo({ top: offsetTop, behavior: "smooth" });
//       }
//     }
//   };
  
  
  
  

//    // Actual function to scroll to a section
//    const scrollToSection = (sectionId) => {
//     const section = document.getElementById(sectionId);
//     if (section) {
//       const navbarHeight = document.querySelector(".navbar").offsetHeight;
//       const sectionPosition = section.offsetTop - navbarHeight - 20; // Adjust offset
//       window.scrollTo({ top: sectionPosition, behavior: "smooth" });
//     }
//   };


//   // Scroll to top function when clicking "Home"
//   const scrollToTop = (e) => {
//     e.preventDefault();
//     navigate("/", { replace: true }); // Forces a re-render of the Home component
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <Navbar bg="light" variant="light" expand="lg" className="shadow-sm px-3"  style={{ padding: "5px 10px" }}>
//       <Container fluid>
//         {/* this is to set the logo design */}
//         <Navbar.Brand href="/" className="fw-bold">
//         <img
//             src="/assets/logo.png" // path of logo
//             alt="Logo"
//             className="rounded-circle"
//             style={{ width: "80px", height: "80px" }}
//           />
//           <span style={{ fontSize: "30px", 
//           fontWeight: "bold", 
//           color: "#355F25", 
//           letterSpacing: "2px",
//           fontFamily: "Lato",
//           marginTop:"10px"}}>AGROCONNECT</span>
          
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse  id="navbar-nav" className="justify-content-end">
//           {/* Navigation links on the right */}
//           <Nav>
//           <Nav.Link href="#home" onClick={(e) => handleScroll(e, "home")}>Home</Nav.Link> {/* Updated */}
//             <Nav.Link href="#about" onClick={(e) => handleScroll(e, "about")}>About</Nav.Link>
//             <Nav.Link href="#guidance" onClick={(e) => handleScroll(e, "guidance")}>Guidance</Nav.Link>
//             <Nav.Link href="#contact" onClick={(e) => handleScroll(e, "contact")}>Contact</Nav.Link>
            
//             {/* <Nav.Link as={Link} to="/guidance">Guidance</Nav.Link> */}
//             <Nav.Link as={Link} to="/login">Login</Nav.Link> 
//             <Nav.Link as={Link} to="/register">Register</Nav.Link>

//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default CustomNavbar;



// // import { Navbar, Nav, Container } from "react-bootstrap";
// // import { useNavigate, useLocation, Link } from "react-router-dom";

// // function CustomNavbar() {
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const handleScroll = (e, targetId) => {
// //     e.preventDefault();
// //     if (location.pathname !== "/") {
// //       navigate("/", { state: { scrollTo: targetId } });
// //     } else {
// //       const section = document.getElementById(targetId);
// //       if (section) {
// //         const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 0;
// //         const offsetTop = section.offsetTop - navbarHeight - 10;
// //         window.scrollTo({ top: offsetTop, behavior: "smooth" });
// //       }
// //     }
// //   };

// //   const scrollToTop = (e) => {
// //     e.preventDefault();
// //     if (location.pathname !== "/") {
// //       navigate("/", { replace: true });
// //     } else {
// //       window.scrollTo({ top: 0, behavior: "smooth" });
// //     }
// //   };

// //   return (
// //     <Navbar
// //       bg="light"
// //       variant="light"
// //       expand="lg"
// //       className="shadow-sm px-3"
// //       style={{ padding: "5px 10px" }}
// //     >
// //       <Container fluid>
// //         <Navbar.Brand href="/" className="fw-bold" onClick={scrollToTop}>
// //           <img
// //             src="/assets/logo.png"
// //             alt="Logo"
// //             className="rounded-circle"
// //             style={{ width: "80px", height: "80px" }}
// //           />
// //           <span
// //             style={{
// //               fontSize: "30px",
// //               fontWeight: "bold",
// //               color: "#355F25",
// //               letterSpacing: "2px",
// //               fontFamily: "Lato",
// //               marginTop: "10px",
// //             }}
// //           >
// //             AGROCONNECT
// //           </span>
// //         </Navbar.Brand>

// //         <Navbar.Toggle aria-controls="basic-navbar-nav" />
// //         <Navbar.Collapse id="navbar-nav" className="justify-content-end">
// //           <Nav>
// //             <Nav.Link href="#home" onClick={(e) => scrollToTop(e)}>
// //               Home
// //             </Nav.Link>
// //             <Nav.Link href="#about" onClick={(e) => handleScroll(e, "about")}>
// //               About
// //             </Nav.Link>
// //             <Nav.Link href="#guidance" onClick={(e) => handleScroll(e, "guidance")}>
// //               Guidance
// //             </Nav.Link>
// //             <Nav.Link href="#contact" onClick={(e) => handleScroll(e, "contact")}>
// //               Contact
// //             </Nav.Link>
// //             <Nav.Link as={Link} to="/login">
// //               Login
// //             </Nav.Link>
// //             <Nav.Link as={Link} to="/register">
// //               Register
// //             </Nav.Link>
// //           </Nav>
// //         </Navbar.Collapse>
// //       </Container>
// //     </Navbar>
// //   );
// // }

// // export default CustomNavbar;





import { Navbar, Nav, Container } from "react-bootstrap";
import { Link,useNavigate,useLocation  } from "react-router-dom";


function CustomNavbar() {
  // Smooth scroll function
  const navigate = useNavigate(); 
  const location = useLocation(); 

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  

   // Actual function to scroll to a section
   const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const navbarHeight = document.querySelector(".navbar").offsetHeight;
      const sectionPosition = section.offsetTop - navbarHeight - 20; // Adjust offset
      window.scrollTo({ top: sectionPosition, behavior: "smooth" });
    }
  };


  // Scroll to top function when clicking "Home"
  const scrollToTop = (e) => {
    e.preventDefault();
    
    if (location.pathname !== "/") {
      // Navigate to home and request scroll after render
      navigate("/", { state: { scrollToTop: true } });
    } else {
      // Already on home — just scroll
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  
  
  
  
  

  return (
    <Navbar bg="light" variant="light" expand="lg" className="shadow-sm px-3 fixed-top"  style={{ padding: "5px 10px" }}>
      <Container fluid>
        {/* this is to set the logo design */}
        <Navbar.Brand href="/" className="fw-bold">
        <img
            src="/assets/logo.png" // path of logo
            alt="Logo"
            className="rounded-circle"
            style={{ width: "80px", height: "80px" }}
          />
          <span style={{ fontSize: "30px", 
          fontWeight: "bold", 
          color: "#355F25", 
          letterSpacing: "2px",
          fontFamily: "Lato",
          marginTop:"10px"}}>AGROCONNECT</span>
          
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse  id="navbar-nav" className="justify-content-end">
          {/* Navigation links on the right */}
          <Nav>
          <Nav.Link href="/" >Home</Nav.Link> 
          {/* Updated onClick={(e) => handleScroll(e, "home")} */}
          {/* <Nav.Link onClick={scrollToTop}>Home</Nav.Link> */}

            <Nav.Link href="#about" onClick={(e) => handleScroll(e, "about")}>About</Nav.Link>
            <Nav.Link href="#guidance" onClick={(e) => handleScroll(e, "guidance")}>Guidance</Nav.Link>
            <Nav.Link href="#contact" onClick={(e) => handleScroll(e, "contact")}>Contact</Nav.Link>
            
            {/* <Nav.Link as={Link} to="/guidance">Guidance</Nav.Link> */}
            <Nav.Link as={Link} to="/login">Login</Nav.Link> 
            <Nav.Link as={Link} to="/register">Register</Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;
