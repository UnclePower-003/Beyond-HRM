import React from "react";
import first_heroImage from "../../assets/first_heroImage.png";
import { motion } from "framer-motion";

import { zoomIn } from "../../assets/Animation";

const Hero = () => {
  return (
    <>
      <section className="bg-white  max-w-7xl mx-auto border-b border-gray-300 pb-5 px-6 hidden md:flex">
        <motion.div
          variants={zoomIn(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex  md:flex-row items-center justify-between overflow-hidden mt-5 "
        >
          {/* Left Text Section */}
          <div className="w-full md:w-1/2 z-10">
            <h1 className="text-lg md:text-6xl font-semibold text-red-700 leading-tight mb-4 uppercase">
              Beyond <span className="text-blue-700">Tech.</span>
            </h1>
            <p className="font-bold mb-6 text-sm md:text-2xl">
              Smarter HR Management for a Modern Workforce Manage payroll,
              requests, attendance, projects, and more — all in one place.
            </p>

            <div className="flex flex-wrap gap-3">
              <button className="bg-blue-100 text-blue-800 px-5 py-2 rounded-md font-semibold hover:bg-blue-200 transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative w-full md:w-1/2  md:h-[460px] overflow-hidden">
            <div className="absolute inset-0 clip-diagonal ">
              <img
                src={first_heroImage}
                alt="IT Solutions"
                className="w-full h-full object-cover rounded-r-lg   "
              />
            </div>
          </div>
        </motion.div>
      </section>

      
      <section className="mobile-container">
        <motion.div
          variants={zoomIn(1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:hidden mx-auto bg-[url('/src/assets/first_heroImage.png')] bg-cover bg-center h-[400px]"
        >
          <div className="filmsection bg-black/50 h-[400px] flex justify-center">
          <div className=" w-full place-content-center px-10">
            <h1 className="text-3xl text-white font-bold leading-tight mb-4 uppercase">
              Beyond Tech.
            </h1>
            <p className="text-white text-sm">
              Smarter HR Management for a Modern Workforce Manage payroll,
              requests, attendance, projects, and more — all in one place.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <button className="bg-blue-500 text-white px-5 py-2 rounded-md ">
                Learn More
              </button>
            </div>
          </div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
