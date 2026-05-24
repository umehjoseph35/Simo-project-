import {
  useState
} from "react";
import {
  IoArrowBack
} from "react-icons/io5";
import {
  FaCheckCircle
} from "react-icons/fa";
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from "react-router-dom";

import LoginErrors from "../PopUp/LoginErrors.jsx"

export default function Email() {
  const [login,
    setLogin] = useState( {
      email: "",
      password: "",
    });

  const [errors,
    setErrors] = useState( {
      email: "",
      password: "",
    });

  const [isShow,
    setIsShow] = useState(false);
  const [loading,
    setLoading] = useState(false);
  const [showPopUp,
    setShowPopUp] = useState(false)

  const navigate = useNavigate();
  const location = useLocation();

  const isForgetPage = location.pathname.includes("/forget");

  const handleShow = (e) => {
    e.preventDefault();
    setIsShow((prev) => !prev);
  };

  const handleChange = (e) => {
    const {
      name,
      value
    } = e.target;

    setLogin((prev) => ({
      ...prev,
      [name]: value.trimStart(),
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const rules = {
    length: login.password.length >= 6,
    upper: /[A-Z]/.test(login.password),
    lower: /[a-z]/.test(login.password),
    number: /[0-9]/.test(login.password),
    symbol: /[^A-Za-z0-9]/.test(login.password),
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!login.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!login.password.trim()) {
      newErrors.password = "Password is required";
    } else if (
      !rules.length ||
      !rules.upper ||
      !rules.lower ||
      !rules.number ||
      !rules.symbol
    ) {
      newErrors.password = "Password must meet all requirements";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowPopUp(true);

      setTimeout(() => {
        setShowPopUp(false);
        navigate("/home");
      }, 2000);

    }, 4000);
  };

  return (
    <>
      {
      isForgetPage ? (
        <div>
          <Outlet />
        </div>
      ): (
        <div className="w-full h-dvh bg-gray-100/20 font-sans select-none">

          <div className="w-full h-20 flex items-end bg-white p-3 shadow">
            <button onClick={() => navigate("/registration/login")}>
              <IoArrowBack size={25} />
            </button>
          </div>

          <div className="flex flex-col items-start gap-3 px-6 mt-20">

            <h1 className="text-4xl font-Fjalla font-medium tracking-tighter mb-2">
              WELCOME BACK
            </h1>

            <p className="text-md text-gray-500 font-medium">
              Please enter your Email and Password
            </p>

            {/* LOADING */}
            {loading && (
              <div className="w-full h-20 flex items-center justify-center my-3">
                <span className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
              </div>
            )}

            {!loading && (
              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-1">

                {/* EMAIL */}
                <input
                className={`text-lg text-gray-800 border-b outline-none py-2 bg-transparent
                ${errors.email ? "border-b-red-500": "border-b-gray-400"}`}
                name="email"
                type="email"
                placeholder="Email"
                value={login.email}
                onChange={handleChange}
                />

              {errors.email && (
                <span className="text-sm text-red-500">{errors.email}</span>
              )}

              {/* PASSWORD */}
              <div className="relative mt-3">
                <input
                className={`w-full text-lg text-gray-800 pt-2 border-b outline-none bg-transparent pr-16
                ${errors.password ? "border-b-red-500": "border-b-gray-400"}`}
                type={isShow ? "text": "password"}
                name="password"
                placeholder="Password"
                value={login.password}
                onChange={handleChange}
                />

              <button
                type="button"
                onClick={handleShow}
                className="text-sm text-gray-800 absolute right-0 top-1/2 -translate-y-1/2 px-3 py-1 border border-gray-500 rounded-lg"
                >
                {isShow ? "hide": "show"}
              </button>
            </div>

            {errors.password && (
              <span className="text-sm text-red-500">
                {errors.password}
              </span>
            )}

            {/* PASSWORD RULES */}
            {login.password.length > 0 && (
              <ul className="flex flex-col gap-2 py-3 mt-1">
                {[{
                  label: "At least 6 characters", valid: rules.length
                },
                  {
                    label: "Contains uppercase letter", valid: rules.upper
                  },
                  {
                    label: "Contains lowercase letter", valid: rules.lower
                  },
                  {
                    label: "Contains number", valid: rules.number
                  },
                  {
                    label: "Contains symbol", valid: rules.symbol
                  },
                ].map((item, index) => (
                    <li
                      key={index}
                      className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-all duration-300
                      ${
                      item.valid
                      ? "bg-green-100 text-green-700": "bg-gray-100 text-gray-500"
                      }`}
                      >
                      <FaCheckCircle
                        className={`text-lg
                        ${item.valid ? "text-green-500": "text-gray-400"}`}
                        />
                      <span className="font-medium">{item.label}</span>
                    </li>
                  ))}
              </ul>
            )}

            {/* FORGET PASSWORD */}
            <NavLink
              to="forget"
              className="text-md text-orange-500 font-medium mt-3"
              >
              Forget Password?
            </NavLink>

            {/* SUBMIT */}
            <button
              type="submit"
              className={`text-md p-3 mt-8 rounded-full transition flex items-center justify-center gap-2
              ${
              !loading
              ? "bg-gray-800 text-white hover:bg-gray-900": "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
              >
              Log in
            </button>
          </form>
        )}

      </div>

      {showPopUp &&
      <LoginErrors setShowPopUp={setShowPopUp} />
      }
    </div>
  )}
</>
);
}