import { Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Donate from "../components/Donate";
import Login from "../components/Login";
import Signup from "../components/Signup";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/donate" element={<Donate />} />
      {/* <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup/>} /> */}
    </Routes>
  );
}
