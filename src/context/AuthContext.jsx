// import { createContext, useState, useEffect } from "react";

// export const AuthContext = createContext();

// const AuthProvider = ({ children }) => {
//   const [buyer, setBuyer] = useState(null);

//   useEffect(() => {
//     const storedBuyer = JSON.parse(localStorage.getItem("buyer"));
//     if (storedBuyer) {
//       setBuyer(storedBuyer);
//     }
//   }, []);

//   const loginBuyer = (buyerData) => {
//     localStorage.setItem("buyer", JSON.stringify(buyerData));
//     setBuyer(buyerData);
//   };

//   const logoutBuyer = () => {
//     localStorage.removeItem("buyer");
//     setBuyer(null);
//   };

//   return (
//     <AuthContext.Provider value={{ buyer, loginBuyer, logoutBuyer }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthProvider;


import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [buyer, setBuyer] = useState(null);
  const [farmer, setFarmer] = useState(null);

  useEffect(() => {
    const storedBuyer = JSON.parse(localStorage.getItem("buyer"));
    const storedFarmer = JSON.parse(localStorage.getItem("farmer"));
    if (storedBuyer) setBuyer(storedBuyer);
    if (storedFarmer) setFarmer(storedFarmer);
  }, []);

  const loginBuyer = (buyerData) => {
    localStorage.setItem("buyer", JSON.stringify(buyerData));
    setBuyer(buyerData);
  };

  const loginFarmer = (farmerData) => {
    localStorage.setItem("farmer", JSON.stringify(farmerData));
    setFarmer(farmerData);
  };

  const logoutBuyer = () => {
    localStorage.removeItem("buyer");
    setBuyer(null);
  };

  const logoutFarmer = () => {
    localStorage.removeItem("farmer");
    setFarmer(null);
  };

  return (
    <AuthContext.Provider value={{ buyer, farmer, loginBuyer, loginFarmer, logoutBuyer, logoutFarmer }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
