import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { navItems } from "../assets/Assets";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    const checkScreenSize = () => setIsLargeScreen(window.innerWidth >= 768);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Handle scroll hide/show only on large screens
  useEffect(() => {
    if (!isLargeScreen) return;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isLargeScreen]);

  useEffect(() => {
    const nav = document.querySelector("nav");
    if (nav) {
      setNavHeight(nav.offsetHeight);
      document.body.style.paddingTop = `${nav.offsetHeight}px`;
    }
    const handleResize = () => {
      if (nav) {
        setNavHeight(nav.offsetHeight);
        document.body.style.paddingTop = `${nav.offsetHeight}px`;
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(()=>{
    document.body.sytle.overflow=isOpen? "hidden":"";
    return()=>(document.style.overflow="");
  },[isOpen]);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1 }}
      className={`fixed top-0 left-0  w-full z-50 transition-transform duration-500 ${
        isLargeScreen
          ? showNav
            ? "translate-y-0"
            : "-translate-y-full"
          : "translate-y-0"
      } bg-white `}
    >
      <div className="max-w-7xl mx-auto px-6  flex justify-between items-center   border-b border-gray-300">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <Link 
          to="/">
          <img
            src={logo}
            alt="Logo"
            className="w-50 h-25  object-contain cursor-pointer"
          />
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-gray-900">
          {navItems.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                className="relative group text-lg font-medium transition-all duration-300"
                style={{
                  fontSize: "16px",
                  fontFamily: "'TondoCorp-Regular', sans-serif",
                }}
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        <div className=" hidden md:flex">
          <Link
            to="Register"
            className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-98"
            style={{
              fontSize: "16px",
              fontFamily: "'TondoCorp-Regular', sans-serif",
            }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/80 backdrop-blur-lg border-t border-gray-200 shadow-lg">
          <ul className="  flex flex-col items-center space-y-4 py-4 text-gray-900 text-lg">
            {navItems.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="relative group text-lg font-medium transition-all duration-300"
                  style={{
                    fontSize: "16px",
                    fontFamily: "'TondoCorp-Regular', sans-serif",
                  }}
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
