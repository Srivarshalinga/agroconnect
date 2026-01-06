// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import ReactDOM from "react-dom/client";
// import "bootstrap/dist/css/bootstrap.min.css"
// import './index.css'
// import App from './App.jsx'
// import AuthProvider from "./context/AuthContext";

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <AuthProvider>
//     <App />
//   </AuthProvider>
// );


import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import "bootstrap/dist/css/bootstrap.min.css";
import './index.css';
import App from './App.jsx';
import AuthProvider from "./context/AuthContext";

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
