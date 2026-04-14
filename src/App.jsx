import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import DashboardPage  from "./Pages/DashboardPage";
import SiginPage from "./Pages/SiginPage";
import Signuppage from "./Pages/Signuppage";

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/signin" element={<SiginPage />} />
          <Route path="/signup" element={<Signuppage />} />
        </Routes>
    </BrowserRouter>
  );
};

export default App;

