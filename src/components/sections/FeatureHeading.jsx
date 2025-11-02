import React from "react";
import { motion } from "framer-motion";
import { zoomIn, } from "../../assets/Animation";


const FeatureHeading = () => {
  return (
    <section className=" pt-10">
      <motion.div
        variants={zoomIn(1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="p-3 text-center space-y-5 "
      >
        <h1 className="text-4xl font-semibold text-gray-800 ">Key Features</h1>
        <p
          style={{
            fontSize: "16px",
            fontFamily: "'TondoCorp-Regular', sans-serif",
          }}
          className="text-center text-gray-400"
        >
          Credibly grow premier ideas rather than bricks-and-clicks strategic
          theme areas distributed for stand-alone web-readiness.
        </p>
      </motion.div>

    </section>
  );
};

export default FeatureHeading;
