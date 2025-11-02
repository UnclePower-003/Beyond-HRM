import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { WhyData } from "../../assets/WhyChooseUs/Why";
import WhyContent from "../../assets/WhyChooseUs/WhyChooseUs.jpg";
import { zoomDiv, zoomIn } from "../../assets/Animation";

const WhyUs = () => {
  return (
    <div className=" pt-10 pb-5 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center border-b border-gray-300 pb-15">
        {/* Heading Section */}
        <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Why Choose <span className="text-red-600">Us?</span>
        </motion.h1>

        <motion.p className="max-w-2xl mx-auto text-gray-600 text-base sm:text-lg mb-12 leading-relaxed">
          We simplify your HR operations with transparency, automation, and
          security — empowering your team to focus on what truly matters.
        </motion.p>

        {/* Features Grid */}

        <motion.div
          variants={zoomIn(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 w-full max-w-7xl mx-auto px-4 md:px-8"
        >
          {/* Left Image Section */}
          <div className="flex-shrink-0 w-full lg:w-1/2">
            <img
              src={WhyContent}
              alt="Why Choose Us"
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>

          {/* Right Text Section */}
          <div className=" grid md:grid-cols-3 gap-5 ">
            {WhyData.map((items, index) => (
              <motion.div
                key={index}
                className="flex md:flex-col items-center text-center bg-blue-500/5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <img
                  src={items.icon}
                  alt={items.text}
                  className="md:w-full md:h-30 w-40 h-full object-cover object-center md:rounded-t-xl"
                />
                <p className="text-s md:text-sm font-semibold text-gray-800 px-3 py-4">
                  {items.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WhyUs;
