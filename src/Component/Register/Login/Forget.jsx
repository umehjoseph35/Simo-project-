import {
  useState
} from "react"
import {
  IoClose
} from "react-icons/io5";
import {
  useNavigate
} from "react-router-dom"

import Success from "../PopUp/Success.jsx"
import Errors from "../PopUp/Errors.jsx"


export default function Forget () {
  const [recove,
    setRecove] = useState( {
      email: ""
    })

  const [errors,
    setErrors] = useState( {})

  const [isLoading,
    setIsLoading] = useState(false)

  const [isShow,
    setIsShow] = useState(false)

  const navigate = useNavigate();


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
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsShow(true)
    }, 2000);
  }


  return (
    <div onSubmit={handleSubmit} className='w-full h-dvh bg-gray-100/20 font-sans select-none relative'>
      <div className='w-full h-20 flex items-end justify-end bg-white p-3 shadow '>
        <button onClick={() => navigate("/registration/login/email")}>
          <IoClose className="text-3xl text-gray-700" />
        </button>
      </div>
      <div className='flex flex-col items-start gap-3 px-6 mt-20 '>
        <h1 className="text-4xl font-Fjalla font-medium tracking-tighter mb-4">RECOVER PASSWORD</h1>

        <p className="text-md text-gray-500 mb-2">
          Please put in your email address we'll send yiu a message to reset yiur password.
        </p>

        {isLoading && <div className="w-full h-20 flex items-center justify-center my-3">
          <span className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></span>
        </div>
        }

        {!isLoading && <form className="w-full flex flex-col">
          <input
          className="text-lg text-gray-800 border-b-2 border-b-gray-500 outline-none py-2"
          name="email"
          type="email"
          value={recove.email}
          placeholder="input email"
          onChange={handleChange}
          />

        {errors.email && (
          <span className="text-sm text-red-500 mt-1 ">{errors.email}</span>
        )}

        <button
          type="submit"
          className={` w-full text-md p-3 mt-8 rounded-full transition flex items-center  justify-center gap-2 ${!recove.email.trim() ? "border border-b-gray-500": "bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:bg-gray-900" } `}>
          Next
        </button>
      </form>
      }
    </div>

    {isShow &&
    <Errors setIsShow={setIsShow} />
    }
  </div>
)
}