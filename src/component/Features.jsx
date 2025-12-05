import chat from '../images/chat.png'
// import unnamed from '../images/unnamed.png'
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NaturePeopleIcon from '@mui/icons-material/NaturePeople';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import LiveHelpIcon from '@mui/icons-material/LiveHelp';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
export default function Features() {
  return (
    <section className="w-full min-h-screen flex items-center bg-[#f4f2f8] px-6 md:px-20 py-20">


      <div className="grid grid-cols-2 md:grid-cols-3 bg-white rounded-2xl shadow-sm overflow-hidden  w-full">
        <div className="p-8 border-r border-b">
          <p className="text-[#b21c62] font-semibold text-sm flex items-center gap-2">
            <span className="w-6 h-[3px] bg-[#b21c62] inline-block rounded"></span>
            About Us
          </p>
          <h3 className="font-bold text-2xl text-gray-900 mt-3 leading-snug">
            Lillypad is the only Real
            <br /> Estate Investment tool
            <br /> you need for your
            <br /> business
          </h3>
        </div>
        <div className="p-8 border-r border-b">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#f5f1fa] flex items-center justify-center">
              <NaturePeopleIcon />
            </div>
            <h3 className="font-semibold text-lg text-gray-900">
              Become a Data-Driven Investor
            </h3>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Lilypads is the cloud-based real estate investment platform that helps you make
            data-driven investment decisions and assists with reaching your long term investment objectives.
          </p>
        </div>

        <div className="p-8 border-b">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#f5f1fa] flex items-center justify-center">
              <LocationCityIcon />
            </div>
            <h3 className="font-semibold text-lg text-gray-900">
              Lillypads can help you make smarter decisions.
            </h3>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Streamline your investment evaluation process and collaborate in reaching your long term investment objectives          </p>
        </div>



        <div className="p-8 border-r">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#f5f1fa] flex items-center justify-center">
              <LiveHelpIcon />
            </div>
            <h3 className="font-semibold text-lg text-gray-900">
              Manager Due Diligence
            </h3>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Evaluate managers against your objectives using traditional risk metrics with the addition of factor analysis. All it takes is a set of returns          </p>
        </div>




        <div className="p-8 border-r">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#f5f1fa] flex items-center justify-center">
              <AutoStoriesIcon />
            </div>
            <h3 className="font-semibold text-lg text-gray-900">
              Optimize Asset Allocation
            </h3>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Understand the underlying risk drivers in your portfolio using the Lilypads analysis factors  and then optimize that portfolio based on objectives
          </p>
        </div>

        <div className="p-8  ">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#f5f1fa] flex items-center justify-center">
              <GroupAddIcon />
            </div>
            <h3 className="font-semibold text-lg text-gray-900">
              Our Subscribers
            </h3>
          </div>
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            Serving a constellation of global subscribers Pension funds, Funds of Funds, Banks, Family offices, Asset managers, Wealth Managers
          </p>
        </div>

      </div>
    </section>
  );
}
