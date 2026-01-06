import { Container, Carousel } from "react-bootstrap";
import { useLocation } from "react-router-dom";

import React, { useEffect, useState } from "react";
import "./About.css"; // Import the CSS file
import "../styles/Guidance.css";

// tranformations for the cards of about section
const Home = () => {
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
          setShowCards(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.3 }
    );
  
    const steps = document.querySelectorAll('.guidance-step');
    steps.forEach((step) => observer.observe(step));
  
    return () => {
      steps.forEach((step) => observer.unobserve(step));
    };
  }, []);
  
  
  
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      {
        threshold: 0.3,
      }
    );
  
    const cards = document.querySelectorAll('.about-card');
cards.forEach((card) => observer.observe(card));

  
    return () => {
      cards.forEach((card) => observer.unobserve(card));
    };
  }, []);
  
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToTop) {
      // Scroll after Home is rendered
      window.scrollTo({ top: 0, behavior: "smooth" });
  
      // Clear the state so it doesn't persist on refresh or next nav
      window.history.replaceState({}, document.title);
    }
  }, [location]);
  
  
  

  return (
    <div style={{ marginTop: "20px" }}>


      {/* Carousel Section */}
      <div id="home" className="carousel-container">
      <Carousel className="mt-3">
        <Carousel.Item>
          <img className="d-block w-100" src="/assets/carousel1.jpg" alt="First slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 " src="/assets/carousel2.jpg" alt="Second slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block  w-100" src="/assets/caroousel3.jpg" alt="Third slide" />
        </Carousel.Item>
      </Carousel>
      </div>

      {/* About Section */}
      <div id="about" className="about-container mt-5">
        <h2 className="headings">About</h2>
        <p className="about-description">
          AGROCONNECT is an innovative online marketplace designed to bridge the gap between farmers and buyers.
          Our platform provides a seamless way for farmers to list their crops for sale, while buyers can purchase
          high-quality produce directly from the source. With AI-driven crop price prediction, we empower farmers
          with real-time market insights, ensuring fair pricing and improved decision-making.
        </p>

        <div className="about-cards">
          <div className={`about-card left ${showCards ? "show" : ""}`}>
            <img src="/assets/connecting-farmers.jpg" alt="Connecting Farmers" />
            <h3>Connecting Farmers</h3>
            <p>
            Farmers can sell their crops directly, connect with a larger market, and achieve better prices by eliminating middlemen.
            </p>
          </div>
          <div className={`about-card bottom ${showCards ? "show" : ""}`}>
            <img src="/assets/connecting-buyers.jpg" alt="Connecting Buyers" />
            <h3>Connecting Buyers</h3>
            <p>
            Buyers can purchase fresh, organic produce directly from farmers, guaranteeing quality, fair prices, and support for local agriculture.
            </p>
          </div>
          <div className={`about-card right ${showCards ? "show" : ""}`}>
            <img src="/assets/crop-price-prediction-abt.jpg" alt="AI Price Prediction" />
            <h3>Crops Price Prediction</h3>
            <p>
            AGROCONNECT leverages machine learning to forecast crop prices, enabling farmers to make smarter decisions and optimize their earnings.
            </p>
          </div>
        </div>
      </div>



      {/* Guidance Section */}
      <div id="guidance" className="guidance-container">
        <h2 className="headings">Guidance</h2>
        <p className="guidance-description">
          Follow these simple steps to use AGROCONNECT efficiently and connect with the farming community.
        </p>
        <div className="guidance-steps">
          <div className="guidance-step left">
            <img src="/assets/guidance-step-1.avif" alt="Register & Login" />
            <div>
            <h3>1. Register & Login</h3>
            <p>Create an account as a farmer or buyer to get started.</p>
            </div>
          </div>
          <div className="guidance-step right">
            <div>
            <h3>2. List & Browse Crops</h3>
            <p>Farmers can list crops for sale, and buyers can explore available produce.</p>
            </div>
            <img src="/assets/guidance.png" alt="List & Browse Crops" />
          </div>
          <div className="guidance-step left">
            <img src="/assets/guidance-step-3(new).jpg" alt="Buyer Connection" />
            <div>
            <h3>3. Buyer Connection</h3>
            <p>Buyers can connect with farmers to purchase high-quality produce.</p>
            </div>
          </div>
          <div className="guidance-step right">
            <div>
            <h3>4. Smart Insights</h3>
            <p>Use AI-driven crop price predictions to make better market decisions.</p>
            </div>
            <img src="/assets/guidance-step-4.jpg" alt="Smart Insights" />
          </div>
        </div>
      </div>
    </div>
    
  );
}

export default Home;


{/* Contact Section
<div id="contact" className="contact-container">
  <h2 className="headings">Contact Us</h2>
  <p className="contact-description">
    Have questions or need assistance? Reach out to us!
  </p>
  <div className="contact-details">
    <p><strong>Email:</strong> support@agroconnect.com</p>
    <p><strong>Phone:</strong> +91 98765 43210</p>
    <p><strong>Address:</strong> Warangal, Telangana, India</p>
  </div>
</div> */}

// import { Container, Carousel } from "react-bootstrap";
// import React, { useEffect, useState } from "react";
// import "./About.css"; // Import the CSS file
// import "../styles/Guidance.css";



// // tranformations for the cards of about section
// const Home = () => {
//   const [showCards, setShowCards] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const aboutSection = document.getElementById("about");
//       if (aboutSection) {
//         const rect = aboutSection.getBoundingClientRect();
//         if (rect.top < window.innerHeight * 0.75) {
//           setShowCards(true);
//         }
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   //to scroll to guidance whenn clicked on guidance tab
//   useEffect(() => {
//     const handleScroll = () => {
//       document.querySelectorAll(".guidance-step").forEach((step) => {
//         const rect = step.getBoundingClientRect();
//         if (rect.top < window.innerHeight * 0.75 && !step.classList.contains("show")) {
//           step.classList.add("show");
//         }
//       });
//     };
  
//     window.addEventListener("scroll", handleScroll);
//     handleScroll(); // Call once to check if already visible
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);
  
  

//   return (
//     <div style={{ marginTop: "20px" }}>


//       {/* Carousel Section */}
//       <section id="home" className="carousel-container">
//       <Carousel className="mt-3">
//         <Carousel.Item>
//           <img className="d-block w-100" src="/assets/carousel1.jpg" alt="First slide" />
//         </Carousel.Item>
//         <Carousel.Item>
//           <img className="d-block w-100" src="/assets/carousel2.jpg" alt="Second slide" />
//         </Carousel.Item>
//         <Carousel.Item>
//           <img className="d-block w-100" src="/assets/caroousel3.jpg" alt="Third slide" />
//         </Carousel.Item>
//       </Carousel>
//       </section>


//       {/* About Section */}
//       <div id="about" className="about-container">
//         <h2 className="headings">About</h2>
//         <p className="about-description">
//           AGROCONNECT is an innovative online marketplace designed to bridge the gap between farmers and buyers.
//           Our platform provides a seamless way for farmers to list their crops for sale, while buyers can purchase
//           high-quality produce directly from the source. With AI-driven crop price prediction, we empower farmers
//           with real-time market insights, ensuring fair pricing and improved decision-making.
//         </p>

//         <div className="about-cards">
//           <div className={`about-card left ${showCards ? "show" : ""}`}>
//             <img src="/assets/connecting-farmers.jpg" alt="Connecting Farmers" />
//             <h3>Connecting Farmers</h3>
//             <p>
//             Farmers can sell their crops directly, connect with a larger market, and achieve better prices by eliminating middlemen.
//             </p>
//           </div>
//           <div className={`about-card bottom ${showCards ? "show" : ""}`}>
//             <img src="/assets/connecting-buyers.jpg" alt="Connecting Buyers" />
//             <h3>Connecting Buyers</h3>
//             <p>
//             Buyers can purchase fresh, organic produce directly from farmers, guaranteeing quality, fair prices, and support for local agriculture.
//             </p>
//           </div>
//           <div className={`about-card right ${showCards ? "show" : ""}`}>
//             <img src="/assets/crop-price-prediction-abt.jpg" alt="AI Price Prediction" />
//             <h3>Crops Price Prediction</h3>
//             <p>
//             AGROCONNECT leverages machine learning to forecast crop prices, enabling farmers to make smarter decisions and optimize their earnings.
//             </p>
//           </div>
//         </div>
//       </div>



//       {/* Guidance Section */}
//       <div id="guidance" className="guidance-container">
//         <h2 className="headings">Guidance</h2>
//         <p className="guidance-description">
//           Follow these simple steps to use AGROCONNECT efficiently and connect with the farming community.
//         </p>
//         <div className="guidance-steps">
//           <div className="guidance-step left">
//             <img src="/assets/carousel!.jpeg" alt="Register & Login" />
//             <div>
//             <h3>1. Register & Login</h3>
//             <p>Create an account as a farmer or buyer to get started.</p>
//             </div>
//           </div>
//           <div className="guidance-step right">
//             <div>
//             <h3>2. List & Browse Crops</h3>
//             <p>Farmers can list crops for sale, and buyers can explore available produce.</p>
//             </div>
//             <img src="/assets/carousel!.jpeg" alt="List & Browse Crops" />
//           </div>
//           <div className="guidance-step left">
//             <img src="/assets/carousel!.jpeg" alt="Buyer Connection" />
//             <div>
//             <h3>3. Buyer Connection</h3>
//             <p>Buyers can connect with farmers to purchase high-quality produce.</p>
//             </div>
//           </div>
//           <div className="guidance-step right">
//             <div>
//             <h3>4. Smart Insights</h3>
//             <p>Use AI-driven crop price predictions to make better market decisions.</p>
//             </div>
//             <img src="/assets/carousel!.jpeg" alt="Smart Insights" />
//           </div>
//         </div>
//       </div>


//       {/* Contact Section
// <div id="contact" className="contact-container">
//   <h2 className="headings">Contact Us</h2>
//   <p className="contact-description">
//     Have questions or need assistance? Reach out to us!
//   </p>
//   <div className="contact-details">
//     <p><strong>Email:</strong> support@agroconnect.com</p>
//     <p><strong>Phone:</strong> +91 98765 43210</p>
//     <p><strong>Address:</strong> Warangal, Telangana, India</p>
//   </div>
// </div> */}


//     </div>
    
//   );
// }
