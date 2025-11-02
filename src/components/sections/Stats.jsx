import React from "react";
import { motion } from "framer-motion";
import { slideLeft, zoomDiv, zoomIn } from "../../assets/Animation";
import { stats } from "../../assets/Assets";
import { ZoomInIcon } from "lucide-react";

const Stats = () => {
  return (
    <section className="  py-5 px-2  ">
      {/* Header */}
      <motion.div
        variants={slideLeft(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mb-12 px-3 sm:px-6"
      >
        <div className="flex flex-row items-center justify-between gap-2 ">
          {/* Left - Title */}
          <div className="md:flex-1 text-left ">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight bg-clip-text drop-shadow-sm">
              Beyond
              <span className="block text-blue-700">Business </span>
            </h2>
          </div>
          <p className=" mx-5 h-30 border-l border-gray-300"></p>
          {/* Right - Paragraph */}
          <div className="md:flex-1">
            <p className="text-gray-600 text-sm md:text-xl leading-relaxed tracking-wide "
         
            >
              Empowering modern businesses with cloud-driven efficiency,
              flexibility, and seamless management — built for the future.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        variants={zoomIn(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }} 
        className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-lg shadow-lg py-10 px-6 sm:px-10 max-w-6xl mx-auto"
      >
        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between text-center gap-10">
          {stats.map((item, index) => (
            <React.Fragment key={item.id}>
              <div className="flex flex-col items-center">
                <h3 className="text-white text-3xl font-extrabold tracking-tight">
                  {item.value}
                </h3>
                <p className="text-blue-100 text-sm mt-1 font-medium">
                  {item.label}
                </p>
              </div>
              {index !== stats.length - 1 && (
                <div className="h-10 w-px bg-blue-200/50"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className="grid grid-cols-2 gap-y-10 gap-x-8 text-center lg:hidden">
          {stats.map((item) => (
            <div key={item.id}>
              <h3 className="text-white text-2xl font-extrabold">
                {item.value}
              </h3>
              <p className="text-blue-100 text-sm mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Stats;
