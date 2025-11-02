import React from "react";
import { keyFeaturesItems } from "../assets/Assets";
import { zoomDiv } from "../assets/Animation";
import { motion } from "framer-motion";
import FeaturesSection from "../components/sections/FeaturesSection"

const AboutUs = () => {
  return (
    <section className="bg-[#f8f9fb] text-gray-800">
      {/* ======= HERO SECTION ======= */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 items-center gap-10">
        {/* LEFT TEXT */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            About <span className="text-blue-600">BeyondTech Nepal</span>
          </h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            BeyondTech Nepal is dedicated to empowering modern businesses with
            innovative software solutions. We deliver cloud-driven platforms
            that enhance productivity, flexibility, and performance across
            industries — enabling organizations to thrive in a rapidly evolving
            digital world.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to simplify complex processes with user-friendly,
            efficient, and scalable solutions that support every step of your
            business growth.
          </p>
        </div>
      </div>

      {/* ======= FEATURES SECTION ======= */}
      <div className="max-w-7xl mx-auto px-6 pt-10  ">
        <h2 className="text-3xl font-bold text-center ">
          Our <span className="text-blue-600">Core Services</span>
        </h2>

        <FeaturesSection />
      </div>
    </section>
  );
};

export default AboutUs;
