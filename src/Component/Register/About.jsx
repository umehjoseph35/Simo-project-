import {
  motion,
  AnimatePresence
} from "framer-motion";

export default function About( {
  image, alt, supHeading, text
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={image}
        initial={ { opacity: 0, x: 50 }}
        animate={ { opacity: 1, x: 0 }}
        exit={ { opacity: 0, x: -50 }}
        transition={ { duration: 0.4 }}
        className="w-full flex flex-col items-center justify-center p-4"
        >
        <img src={image} alt={alt} className="w-100 mb-4" />

      <h2 className="text-lg font-bold text-orange-500 mb-2">
        {supHeading}
      </h2>

      <p className="text-gray-600 text-center">
        {text}
      </p>
    </motion.div>
  </AnimatePresence>
);
}