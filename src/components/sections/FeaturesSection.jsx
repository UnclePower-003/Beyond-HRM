import Reac, { useState } from "react";
import { keyFeaturesItems } from "../../assets/Assets";
import { motion } from "framer-motion";
import { zoomIn } from "../../assets/Animation";


const FeaturesSection = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };
  return (
    <div className="container max-w-7xl mx-auto px-3 py-5">
      
      <motion.div
        variants={zoomIn(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-5 justify-items-center mt-10"
      >
        {keyFeaturesItems.map((features, id) => {
          const isExpanded = expandedCard === id;
          const maxLength = 100;
          const text =
            features.desc.length > maxLength && !isExpanded
              ? features.desc.slice(0, maxLength) + "..."
              : features.desc;

          return (
            <div
              key={id}
              className="rounded-xl shadow-xl min-w-[240px] max-w-[450px] bg-white overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="h-60 w-full">
                <img
                  src={features.img}
                  alt={features.title}
                  className="rounded-t-xl w-full h-full object-cover object-center"
                />
              </div>

              <div className="px-4 py-5">
                <h1 className="font-bold text-lg text-gray-800 mb-2">
                  {features.title}
                </h1>

                <p className="text-gray-600 text-sm leading-relaxed">{text}</p>

                {features.desc.length > maxLength && (
                  <button
                    onClick={() => toggleExpand(id)}
                    className="mt-2 text-blue-600 text-sm font-semibold hover:underline focus:outline-none"
                  >
                    {isExpanded ? "View Less" : "View More"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default FeaturesSection;
