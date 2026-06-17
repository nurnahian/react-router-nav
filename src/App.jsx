import React from "react";

import {Route, Routes } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Product";
import Layout from "./components/Layout";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
