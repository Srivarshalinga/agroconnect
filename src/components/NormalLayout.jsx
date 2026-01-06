import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const NormalLayout = () => {
  return (
    <>
      <Navbar />  {/* ✅ Normal Navbar for Home, Login, Register */}
      <Outlet />  {/* ✅ Dynamic Content will load here */}
      <Footer />  {/* ✅ Footer remains */}
    </>
  );
};

export default NormalLayout;
