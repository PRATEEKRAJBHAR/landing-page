import FireplaceIcon from "@mui/icons-material/Fireplace";
import { NavLink } from "react-router-dom";
import chat from '../images/chat.png'
export default function Navbar() {
    const menu = [
        { name: "Home", to: "/" },
        { name: "Network", to: "/Network" },
        { name: "Product", to: "/Product" },
        { name: "Technology", to: "/Technology" },
        { name: "Our Story", to: "/Our-Story" },
        { name: "Knowledge Center", to: "/Knowledge-Center" },
    ];
    return (
            <nav className="flex justify-between items-center px-6 md:px-20 py-6
bg-[linear-gradient(to_right,white_58%,#6b21a8_30%)]">


            <div className="flex items-end gap-2">
                <img
                    src={chat}
                    className="w-16 drop-shadow-xl"
                    alt="Investment Mobile UI" />

            </div>

            <ul className="hidden md:flex gap-8 mr-80 text-gray-700 font-medium">
                {menu.map((item, i) => (
                    <li key={i}>
                        <NavLink
                            to={item.to}
                            className={({ isActive }) =>
                                isActive
                                    ? "text-purple-600 font-semibold"
                                    : "hover:text-purple-500"
                            }
                        >
                            {item.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
            <div className="flex gap-4">
                <button className="px-4 py-2 bg-[#6b21a8] border-2 border-white text-white rounded-lg">
                    Contact Us
                </button>
                <button className="hidden md:block px-4 text-purple-600 bg-white py-2 border rounded-lg">
                    Login
                </button>
            </div>
        </nav>
    );
}
