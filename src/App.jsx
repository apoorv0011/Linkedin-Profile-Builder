import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/MainLayout";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Headline from "./pages/Headline";
import Skills from "./pages/Skills";
import JobMatch from "./pages/JobMatch";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutMe />} />
            <Route path="/headline" element={<Headline />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/job-match" element={<JobMatch />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
