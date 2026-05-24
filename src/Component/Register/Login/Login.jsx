import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  IoArrowBack
} from "react-icons/io5";
import {
  FiMail
} from "react-icons/fi";
import {
  FcGoogle
} from "react-icons/fc";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const isEmailPage = location.pathname.includes("/email");

  return (
    <>
  { isEmailPage ? (
        <div>
          <Outlet />
        </div>
      ): (
        <div className="w-full h-dvh bg-gray-100/20 font-sans select-none">
          <div className="w-full h-20 flex items-end bg-white p-3 shadow">
            <button onClick={() => navigate("/registration")}>
              <IoArrowBack size={25} />
            </button>
          </div>

          {/* LOGIN MAIN UI */}
          <div className="flex flex-col items-start gap-3 px-6 mt-20">
            <h1 className="text-4xl font-Fjalla font-medium tracking-tighter mb-4">
              LOG IN
            </h1>

            <NavLink
              to="email"
              className="w-full flex items-center justify-center text-md text-white font-medium bg-gradient-to-r from-orange-500 to-yellow-500 p-2 rounded-full relative active:opacity-25"
              >
              <span className="absolute left-3">
                <FiMail size={20} />
              </span>
              Continue with Email
            </NavLink>

            <button className="w-full flex items-center justify-center text-md text-orange-500 font-medium p-2 border-2 border-orange-500 rounded-full relative active:opacity-25">
              <span className="absolute left-3">
                <FcGoogle size={22} />
              </span>
              Continue with Google
            </button>
          </div>
        </div>
      )}
    </>
  );
}