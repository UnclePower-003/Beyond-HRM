import React from "react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "../assets/logo.png"; //
import { navItems } from "../assets/Assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-blue-200/50 text-gray-700 pt-10 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-15">
          {/* Left - Logo & Card */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="logo" className="w-50 h-12" />
            </div>

            {/* Connect Card */}
            <div className="bg-white shadow rounded-xl p-3  max-w-sm flex flex-col">
              <h3 className="text-2xl font-bold mb-3">Let's Connect</h3>
              <p className="text-gray-400 mb-6">
                We're here to help and answer any question you might have.
              </p>
              <Link to="ContactUs" className="bg-[#1e40ff] text-center text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all ">
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Middle - Quick Links */}
          <div>
            <h3 className="text-lg text-center font-semibold mb-4 border-b border-gray-300 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-3 text-gray-600 cursor-pointer text-center">
              {navItems.map((link) => (
                <li key={link.label} className="hover:text-blue-700">
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-center mb-4 border-b border-gray-300 pb-2">
              Contact Us
            </h3>
            <ul className="space-y-3 text-center text-gray-600 cursor-pointer">
              <li>Baluwatar, Kathmandu</li>
              <li>info@beyondtechnepal.com</li>
              <li>01-4500062</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-5 border-t border-gray-300 pt-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm">
            © 2025{" "}
            <span className="text-[#1e40ff] font-semibold">
              Beyond Tech Nepal
            </span>{" "}
            • All Rights Reserved
          </p>

          {/* Social Icons */}
          <div>
            <Link to="#" className="flex gap-5 mt-4 md:mt-0">
              <Facebook className="w-5 h-5 text-blue-600 hover:text-blue-800 cursor-pointer transition" />
              <Twitter className="w-5 h-5 text-blue-600 hover:text-blue-800 cursor-pointer transition" />
              <Linkedin className="w-5 h-5 text-blue-600 hover:text-blue-800 cursor-pointer transition" />
              <Instagram className="w-5 h-5 text-blue-600 hover:text-blue-800 cursor-pointer transition" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
