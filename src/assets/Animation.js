export const slideUp = (delay = 0) => {
  return {
    hidden: {
      opacity: 0,
      y: 15, // start slightly below
    },
    visible: {
      opacity: 1,
      y: 2, // move to original position
      transition: {
        duration: 0.2,
        delay: 0.2, // optional delay
      },
    },
  };
};

export const zoomIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1, // 1200ms same as AOS duration
      delay: delay,
      ease: "easeOut",
    },
  },
});
export const zoomDiv = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.1,
      delay: 0.1,
      ease: "easeIn",
    },
  },
});
export const slideRight = (delay = 0) => ({
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      delay: delay,
      ease: "easeOut",
    },
  },
});


export const slideLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      delay: delay,
      ease: "easeOut",
    },
  },
});
