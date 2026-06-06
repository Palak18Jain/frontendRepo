import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./shared/Navbar";
import Footer from "./shared/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import ExploreVehicles from "./pages/ExploreVehicles";
// import ViewPackages from "./pages/ViewPackages";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
// import VehicleListing from "./pages/VehicleListing";
// import VehicleDetails from "./pages/VehicleDetails";
import Packages from "./pages/Packages";
import Blogs from "./pages/Blogs";
import VehicleListing from "./pages/VehicleListing";
import VehicleDetails from "./pages/VehicleDetails";
import Profile from "./pages/Profile";
import MyBookings from "./pages/MyBooking";
import BookNow from "./pages/BookNow";


function App() {
  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vehicles" element={<ExploreVehicles />} />
        {/* <Route path="/packages" element={<ViewPackages />} /> */}
        <Route path="/terms" element={<Terms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/vehicles/:type" element={<VehicleListing />} />
       <Route path="/vehicle/:id" element={<VehicleDetails />} /> */}
       <Route path="/packages" element={<Packages />} />
       <Route path="/blogs" element={<Blogs />} />
       <Route path="/vehicles/:type" element={<VehicleListing />} />
       <Route path="/vehicle/:id" element={<VehicleDetails />} />
       <Route path="/explore-vehicles" element={<ExploreVehicles />} />
       <Route path="/profile" element={<Profile />} />
       <Route path="/my-bookings" element={<MyBookings />} />
       <Route path="/book-now" element={<BookNow />} />
      </Routes>

      <Footer />
    </>
  );
}


export default App;