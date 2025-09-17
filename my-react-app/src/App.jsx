import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/navbar";
import Home from "./components/Home/homepage";
import Quiz from "./components/Quiz/quizpage";
import CareerPath from "./components/CareerPath/careerpath";
import Colleges from "./components/Colleges/colleges";
import TimeLine from "./components/TimeLine/timeline";
import Profile from "./components/Profile/profile";
import Footer from "./components/Footer/footer";

// Dummy pages (you can replace with your own components later)

function Database() {
  return <h2 className="text-center text-2xl mt-10">Database Page</h2>;
}

function Collections() {
  return <h2 className="text-center text-2xl mt-10">Collections Page</h2>;
}

function About() {
  return <h2 className="text-center text-2xl mt-10">About Page</h2>;
}

function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/careers" element={<CareerPath />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/timeline" element={<TimeLine />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
