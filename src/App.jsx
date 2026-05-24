import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import "./App.css";

import Opening from "./Component/Opening.jsx";
import Registration from "./Component/Register/Registration.jsx";
import Login from "./Component/Register/Login/Login.jsx";
import Email from "./Component/Register/Login/Email.jsx";
import Forget from "./Component/Register/Login/Forget.jsx";

import Signup from "./Component/Register/Signup/Signup.jsx";
import CreateAccount from "./Component/Register/Signup/CreateAccount.jsx"
import CreatePassword from "./Component/Register/Signup/CreatePassword.jsx"


import Home from "./Component/Navbar/Home.jsx"

export default function App() {
  return (


    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Opening />} />

        <Route path="/registration" element={<Registration />}>
          <Route path="login" element={<Login />}>
            <Route path="email" element={<Email />}>
              <Route path="forget" element={<Forget />} />
            </Route>
          </Route>

          <Route path="signup" element={<Signup />}>
            <Route path="createaccount" element={<CreateAccount />} />
            <Route path="createpassword" element={<CreatePassword />} />
          </Route>
        </Route>

        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}