import { Route, Routes } from "react-router-dom"; // ✅ no BrowserRouter here
import "./App.css";
import HeroSection from "./components/HomePage/HeroSection";
import AboutUs from "./components/AboutUs";
import Footer from "./components/HomePage/Footer";
import Destinations from "./components/Destinations";
import OurServices from "./components/OurServices";
import Contact from "./components/Contact";
import Privacy from "./components/Privacy";
import TermsAndConditions from "./components/TermsAndConditions";
import PageNotFound from "./components/PageNotFound"; // Importing ScrollToTop component
import { Bounce, ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <div className="px-2 py-0 sm:px-6 sm:py-4">
        <main className="container mx-auto py-2 px-0 sm:px-2 sm:py-6">
          <Routes>
            <Route path="/" element={<HeroSection />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/services" element={<OurServices />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </main>
      </div>
      <Footer />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    </>
  );
}

export default App;
