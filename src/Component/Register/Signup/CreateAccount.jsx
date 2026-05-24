import {
  useState
} from "react"

import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  IoArrowBack
} from "react-icons/io5";


export default function CreateAccount() {
  const [recove,
    setRecove] = useState( {
      email: ""
    })

  const [errors,
    setErrors] = useState( {})

  const [checked,
    setChecked] = useState(false);
  const [shake,
    setShake] = useState(false);

  const [loading,
    setloading] = useState(false)

  const navigate = useNavigate();
  const location = useLocation();

  const isCreatePassword = location.pathname.includes("/createpassword")

  const handleChange = (e) => {
    const {
      name,
      value
    } = e.target;
    setRecove((prev) => ({
      ...prev, [name]: value.trimStart()
    }))
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!recove.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }


    if (!checked) {
      setShake(true);

      setTimeout(() => {
        setShake(false);
      }, 250)

      if ("vibrate" in navigator) {
        navigator.vibrate([60, 40, 60]); // fast double vibration
      }

      return;
    }
    setloading(true)

    setTimeout(() => {
      setloading(false)
    }, 1000)
  }

  return (
    <div onSubmit={handleSubmit} className="w-full h-dvh bg-gray-100/20 font-sans select-none">
      <div className="w-full h-20 flex items-end justify-center bg-white p-3 shadow relative">
        <button className="absolute left-3 bottom-4" onClick={() => navigate("/registration/signup")}>
          <IoArrowBack size={25} />
        </button>
        <h1 className="text-xl font-semibold font-Fjalla">CREATE ACCOUNT</h1>
        <div className="w-35 h-1 bg-orange-500 absolute left-0 bottom-0"></div>
      </div>
      <div className="flex flex-col items-start gap-3 px-6 mt-20">
        <h1 className="text-4xl font-Fjalla font-medium tracking-tighter mb-4">
          WHAT'S YOUR EMAIL
        </h1>

        <form className="w-full flex flex-col ">
          <div className="flex flex-col mb-4">
            <input className={`text-lg text-gray-800 outline-none border-b ${errors.email ? "border-red-500": "border-gray-500"}`}
            name="email"
            type="email"
            value={recove.email}
            placeholder="Email"
            onChange={handleChange}
            />

          {errors.email && (
            <span className="text-sm font-serif text-red-500 mt-1 ">{errors.email}</span>
          )}
        </div>

        <div className={`flex items-start gap-2 py-2 ${shake ? "animate-vibrateTilt": ""}`}>
          <input className="mt-1 accent-orange-500"
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          />
        <span className="text-gray-700">By signing up you agree to our policy and that you have read our <a href="/">Terns and Service</a></span>
      </div>

      <div className="flex items-start gap-2 py-2 mb-3">
        <input className="mt-1 accent-orange-500" type="checkbox" />
      <span className="text-gray-700">I would like to receive news, tips and  saving from SIMO</span>
    </div>

    {loading && <div className="w-full h-20 flex items-center justify-center my-3">
      <span className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
    </div>
    }
    {!loading && <button
      type="submit"
      className={`text-md p-3 mt-3 rounded-full transition flex items-center  justify-center gap-2 ${!recove.email.trim() ? "text-gray-400 border border-b-gray-400": "bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:bg-gray-900" } `}>
      Next
    </button>}
  </form>
</div>
</div>
);
}