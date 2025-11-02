import React from "react";
import { UniqueData } from "../../assets/Assets";
import { motion } from "framer-motion";
const Unique = () => {
  return (
    <section className="bg-blue-200/30 py-5 sm:px-6 px-5  pb-20 ">
      <div className="container max-w-7xl mx-auto pt-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-left mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            What Makes <span className="">Us Unique?</span>
          </h2>
          <p
            className="mt-3 text-gray-500 text-base sm:text-lg leading-relaxed"
            style={{
              fontSize: "16px",
              fontFamily: "'TondoCorp-Regular', sans-serif",
            }}
          >
            We provide cutting-edge technology that simplifies operations and
            drives smarter business outcomes.
          </p>
        </motion.div>

        {/* Features */}
        <div className="space-y-20 ">
          {UniqueData.map((unique, index) => (
            <motion.div
              key={unique.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col  rounded-lg lg:rounded-none  ${
                unique.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-5 `}
            >
              {/* Image */}
              <div className="w-full h-50 md:w-full md:h-full  lg:w-1/3 ">
                <img
                  src={unique.image}
                  alt={unique.title}
                  className=" shadow-lg w-full h-50 md:h-full md:w-full object-cover hover:scale-[1.01] rounded-lg lg:rounded-none hover:rounded-lg transition-transform duration-500"
                />
              </div>
              {/* Text */}
              <div className="w- lg:w-1/2  lg:text-left md:p-8     ">
                <h4 className="text-2xl sm:text-3xl font-bold  mb-3">
                  {unique.title}
                </h4>
                <p
                  className="text-gray-400 
                  sm:text-lg text-justify leading-7 tracking-wide px-2"
                  style={{
                    fontSize: "16px",
                    fontFamily: "'TondoCorp-Regular', sans-serif",
                  }}
                >
                  {unique.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Unique;
