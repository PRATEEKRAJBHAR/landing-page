import {
  Facebook,
  Twitter,
  LinkedIn,
  YouTube,
  Pinterest,
} from "@mui/icons-material";
import RssFeedIcon from '@mui/icons-material/RssFeed';
import chat from '../images/chat.png'

export default function Footer() {
  return (
    <footer className="bg-[#1b1b1b] text-gray-300 px-6 md:px-20 py-16">

      <div className="flex flex-col lg:flex-row justify-between gap-14">

        <div className="w-full lg:w-1/2">

          <div className="flex bg-[#232323] p-1 rounded-2xl max-w-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter Your Email Here"
              className="bg-transparent flex-1 px-4 text-gray-300 outline-none"
            />
            <button className="bg-gray-900 px-5 py-2 rounded-full text-white text-sm">
              Subscribe To Newsletter
            </button>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mt-10 text-white leading-snug">
            Signup and start enjoying the benefits today!
          </h2>

          <button className="mt-8 bg-[#7b61ff] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#6a52e6] transition">
            Sign Up To Lilypads
          </button>

          <div className="flex gap-5 mt-10">
            <div className="bg-white text-[#7b61ff] p-3 rounded-full cursor-pointer">
              <Facebook fontSize="medium" />
            </div>
            <div className="bg-white text-[#7b61ff] p-3 rounded-full cursor-pointer">
              <Twitter fontSize="medium" />
            </div>
            <div className="bg-white text-[#7b61ff] p-3 rounded-full cursor-pointer">
              <LinkedIn fontSize="medium" />
            </div>
            <div className="bg-white text-[#7b61ff] p-3 rounded-full cursor-pointer">
              <YouTube fontSize="medium" />
            </div>
            <div className="bg-white text-[#7b61ff] p-3 rounded-full cursor-pointer">
              <RssFeedIcon fontSize="medium" />
            </div>
            <div className="bg-white text-[#7b61ff] p-3 rounded-full cursor-pointer">
              <Pinterest fontSize="medium" />
            </div>
          </div>
        </div>

<div className="w-full lg:w-1/2">

  <div className="flex items-start gap-13 mb-10">
    <img
      src={chat}
      className="w-16 drop-shadow-xl"
      alt="Investment Mobile UI"
    />

    <div className="ml-27">
      <h4 className="font-semibold mb-2 text-white">Reach Us At</h4>
      <p className="text-sm leading-relaxed">
        6751 Columbia Gateway Dr., <br />
        3rd Floor, Columbia, <br />
        MD 21046
      </p>
    </div>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-gray-300">

    <div>
      <h4 className="font-semibold mb-3 text-white">Network</h4>
      <ul className="space-y-2 text-sm">
        <li>Community</li>
        <li>Investor</li>
        <li>Broker</li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-3 text-white">Product</h4>
      <ul className="space-y-2 text-sm">
        <li>Invest</li>
        <li>Discover</li>
        <li>Transact</li>
        <li>Manage</li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-3 text-white">Our Story</h4>
      <ul className="space-y-2 text-sm">
        <li>Approach</li>
        <li>About Us</li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-3 text-white">Technology</h4>
      <ul className="space-y-2 text-sm">
        <li>Artificial Intelligence</li>
        <li>Block Chain</li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-3 text-white">Highlights</h4>
      <ul className="space-y-2 text-sm">
        <li>Impact of COVID-19 on the food sector</li>
        <li>Commercial lending during</li>
        <li>COVID-19: navigating the impact</li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold mb-3 text-white">Knowledge Center</h4>
      <ul className="space-y-2 text-sm">
        <li>Resource</li>
        <li>Blog</li>
      </ul>
    </div>

  </div>
</div>

      </div>

      <p className="mt-16 text-center text-gray-500 text-sm">
        © 2025 Lilypads. All rights reserved.
      </p>
    </footer>
  );
}
