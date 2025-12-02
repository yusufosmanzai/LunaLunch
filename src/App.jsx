import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import SignIn from "./pages/SignIn";
import MealWizard from "./pages/MealWizard";
import Layout from "./components/Layout";

function App() {

  useEffect(() => {
    const handler = () => {
      const header = document.querySelector(".app-header");
      if (!header) return;

      if (window.scrollY > 10) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handler);

    // cleanup on unmount
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/wizard" element={<MealWizard />} />
      </Routes>
    </Layout>
  );
}

export default App;