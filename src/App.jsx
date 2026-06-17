import React, { lazy, Suspense } from "react";

import { Route, Routes } from "react-router";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Products = lazy(() => import("./pages/Product"));

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products" element={<Products />} />
              <Route
                path="*"
                element={
                  <h1 className="min-h-screen bg-slate-50 w-full flex items-center justify-center">
                    404 - Page Not Found
                  </h1>
                }
              />
            </Route>
          </Routes>
        </Suspense>
      </div>
    </>
  );
}

export default App;
