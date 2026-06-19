import { Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home/Home";
import Experiences from "./pages/Home/Experiences";
import Booking from "./pages/Home/Booking";
import RewardsPage from "./pages/Home/RewardsPage";
import FestivalsPage from './pages/Home/FestivalsPage';
import TravelBuddyPage from "./pages/Home/TravelBuddyPage";
import SecurityPage from "./pages/Home/SecurityPage";
import InsightsPage from "./pages/Home/InsightsPage";
import AIPage from "./pages/Home/AIPage";

import Contact from "./pages/Home/Contact";
import Blogs from "./pages/Home/Blogs";
import SignIn from "./pages/Home/SignIn";

// ✅ Import Sustainable Travel
import SustainableTravel from "./pages/Home/SustainableTravel";

import Header from "./components/Common/Header/Header";
import Footer from "./components/Common/Footer/Footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/rewards" element={<RewardsPage />} />
        <Route path="/festivals" element={<FestivalsPage />} />
        <Route path="/travel-buddy" element={<TravelBuddyPage />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/ai" element={<AIPage />} />
        <Route path="/signin" element={<SignIn />} />

        {/* ✅ Sustainable Travel Route */}
        <Route path="/sustainable-travel" element={<SustainableTravel />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/blogs" element={<Blogs />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
