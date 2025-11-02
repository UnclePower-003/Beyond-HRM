import { useState } from "react";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import MainBody from "./pages/MainBody";
import Footer from "./components/Footer";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import Blogs from "./pages/Blogs";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<MainBody />} />
        <Route path="ContactUs" element={<ContactUs />} />
        <Route path="About" element={<AboutUs />} />
        <Route path="Blogs" element={<Blogs />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
