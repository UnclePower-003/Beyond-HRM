import React from "react";
import { motion } from "framer-motion";
import CompletedProjects from "../../assets/CompletedProjects";
import { slideUp } from "../../assets/Animation";

const cardVariants = {
  offscreen: { opacity: 0, y: 20 },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", bounce: 0.2, duration: 0.8 },
  },
};

const OurProjects = () => {
  return (
    <section className="py-10 px-4 max-w-7xl mx-auto ">
      <motion.div
        variants={slideUp(1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="px-3 text-left space-y-5  pb-10 "
      > 
        <h1 className="text-4xl font-semibold text-gray-800 ">Our Solutions</h1>
        <p
          style={{
            fontSize: "16px",
            fontFamily: "'TondoCorp-Regular', sans-serif",
          }}
          className=" text-gray-400 text-justify"
        >
          From advanced networking solutions to intelligent systems, our
          projects are engineered for performance, security, and innovation. We
          combine deep technical expertise with future-focused strategies to
          deliver robust infrastructure.
        </p>
      </motion.div>

<div className="grid md:grid-cols-3 grid-cols-3 gap-1 px-3 md:w-3xl mx-auto ">
  {CompletedProjects.map((project, index) => (
    <motion.div
      key={index}
      className="cursor-pointer overflow-hidden w-full h-full"
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.3 }}
      variants={cardVariants}
      onClick={() => navigate(`/projects/${project.slug}`)}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
      />
    </motion.div>
  ))}
</div>

    </section>
  );
};

export default OurProjects;
