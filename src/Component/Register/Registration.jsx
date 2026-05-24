import {
useState
} from "react";
import {
Outlet,
NavLink,
useLocation
} from "react-router-dom";

import About from "./About.jsx";
import logo from "../Images/logo.png";

import {
IoClose
} from "react-icons/io5";
import {
FiChevronLeft,
FiChevronRight
} from "react-icons/fi";

import internet from "../Images/internet.png";
import noSim from "../Images/noSim.png";
import travel from "../Images/travel.png";
import signal from "../Images/signal.png";
import freeData from "../Images/freeData.png";

export default function Registration() {
const [isOpen,
setIsOpen] = useState(false);
const [currentIndex,
setCurrentIndex] = useState(0);

const location = useLocation();

const isAuthPage =
location.pathname === "/registration/login" ||
location.pathname === "/registration/signup" ||
location.pathname === "/registration/login/email"
||
location.pathname === "/registration/login/email/forget"
||
location.pathname === "/registration/signup/createaccount"
||
location.pathname === "/registration/signup/createpassword"

const data = [{
image: internet,
alt: "internet",
supHeading: "Welcome to SIMO",
text: "SIMO offers fast, reliable mobile internet access anywhere, anytime.",
},
{
image: noSim,
alt: "noSim",
supHeading: "No SIM Required",
text: "No need for a physical SIM card. Everything is digital and instant.",
},
{
image: travel,
alt: "travel",
supHeading: "Flexible Data Plans",
text: "Choose local and international plans that fit your needs.",
},
{
image: signal,
alt: "signal",
supHeading: "Best Signal",
text: "Switch to the strongest network automatically.",
},
{
image: freeData,
alt: "freeData",
supHeading: "Free Data Offers",
text: "Activate promotional data anytime with no card required.",
},
];

const nextSlide = () => {
setCurrentIndex((prev) => (prev + 1) % data.length);
};

const prevSlide = () => {
setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
};

if (isAuthPage) {
return <Outlet />;
}

return (
<div className="w-full h-dvh grid grid-rows-2 bg-gradient-to-b from-orange-500 to-yellow-500 p-4 relative">
{/* LOGO */}
<div className="flex items-center justify-center">
<img src={logo} alt="logo" />
</div>

{/* BUTTONS */}  
<div className="flex flex-col items-center justify-center p-3">  
  <NavLink  
    to="login"  
    className="w-full max-w-xs text-center text-md text-orange-500 font-bold bg-orange-50 rounded-full p-3 mb-3 active:opacity-25"  
    >  
    Login  
  </NavLink>  

  <NavLink  
    to="signup"  
    className="w-full max-w-xs text-center text-md text-white font-bold rounded-full border-2 border-orange-50 p-3 my-3 active:opacity-25"  
    >  
    Sign up  
  </NavLink>  

  <p  
    onClick={() => setIsOpen(true)}  
    className="text-md text-white font-medium mt-5 cursor-pointer active:opacity-25"  
    >  
    Tell me about SIMO  
  </p>  
</div>  

{/* MODAL */}  
{isOpen && (  
  <div className="w-full h-dvh bg-slate-900/50 absolute inset-0 flex items-center justify-center p-6">  
    <div className="w-full max-w-sm h-[80%] flex flex-col bg-white text-center rounded-lg relative overflow-hidden">  
      <button  
        onClick={() => setIsOpen(false)}  
        className="flex justify-end p-4"  
        >  
        <IoClose size={25} />  
      </button>  

      <div className="relative flex-1 flex items-center justify-center">  
        <button  
          onClick={prevSlide}  
          className="absolute left-2 bg-white/70 p-2 rounded-full"  
          >  
          <FiChevronLeft size={25} />  
        </button>  

        <About  
          image={data[currentIndex].image}  
          alt={data[currentIndex].alt}  
          supHeading={data[currentIndex].supHeading}  
          text={data[currentIndex].text}  
          />  

        <button  
          onClick={nextSlide}  
          className="absolute right-2 bg-white/70 p-2 rounded-full"  
          >  
          <FiChevronRight size={25} />  
        </button>  
      </div>  

      <div className="flex justify-center gap-2 p-3">  
        {data.map((_, index) => (  
          <span  
            key={index}  
            onClick={() => setCurrentIndex(index)}  
            className={`w-2.5 h-2.5 rounded-full cursor-pointer ${  
            currentIndex === index ? "bg-orange-500": "bg-gray-300"  
            }`}  
            />  
        ))}  
      </div>  
    </div>  
  </div>  
)}

  </div>  
);  
}