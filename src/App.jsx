import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import GTANavbar from "./components/Navbar";
import ForgotPassword from "./pages/ForgotPassword";
import ComingSoon from "./pages/ComingSoon";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import Items from "./pages/Items";
import AddToCart from "./pages/AddToCart";
import Login from "./pages/Login";
import PrayerTimes from "./pages/PrayerTimes";


export default function App() {
  return (
    <>
      <GTANavbar />
      <div style={{ paddingTop: 80 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="/register" element={<Register />} />
          <Route path="/prayertimes" element={<PrayerTimes />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/items" element={<Items />} />
          <Route path="/cart" element={<AddToCart />} />    
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}
