import { motion } from "framer-motion";
import unname from '../images/unname.png'
import growthImg from '../images/grouth.jpg'
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";

export default function Hero() {
  return (
<nav
  className="px-6 md:px-20 py-6
  bg-[linear-gradient(to_right,white_58%,#6b21a8_30%)]"
>
  <div className="flex items-center justify-between gap-10">
    {/* LEFT CONTENT */}
    <div className="flex-1">
      <p className="text-red-800 font-semibold">
        <HorizontalRuleIcon /> Welcome to the
      </p>

      <h1 className="text-5xl font-bold leading-tight mt-3">Unprecedented</h1>
      <h1 className="text-5xl font-bold leading-tight mt-3">
        Era of <span className="text-red-800">Real Estate </span>
      </h1>
      <h1 className="text-5xl font-bold leading-tight mt-3">
        <span className="text-red-800">Investing</span>
      </h1>

      <p className="mt-4 text-gray-400">
        Lilypads uses sophisticated technologies for data-driven decisions in
      </p>
      <p className="text-gray-400">
        investing, managing and funding commercial real estate assets
      </p>

      <button className="mt-6 px-6 py-3 bg-purple-500 text-white rounded-xl shadow-lg">
        Start Investing Now <ArrowForwardIcon />
      </button>

      <section className="flex justify-left gap-12 py-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-purple-800">658+</h2>
          <p className="text-black">Properties Registered</p>
        </div>

        <div className="text-center">
          <h2 className="text-4xl font-bold text-purple-800">685+</h2>
          <p className="text-black">Deals Cracked</p>
        </div>

        <div className="text-center">
          <h2 className="text-4xl font-bold text-purple-800">255+</h2>
          <p className="text-black">Investors</p>
        </div>
      </section>
    </div>

    {/* RIGHT SIDE IMAGES */}
    <motion.div
      className="flex-1 flex justify-end mt-10 md:mt-0 gap-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <img
        src={unname}
        className="w-72 md:w-96 drop-shadow-xl rounded-4xl border-9 border-gray-300"
        alt="Investment Mobile UI"
      />
      <img
        src={growthImg}
        className="w-72 md:w-96 drop-shadow-xl rounded-4xl border-9 border-gray-300"
        alt="Investment Mobile UI"
      />
    </motion.div>
  </div>
</nav>

  );
}
