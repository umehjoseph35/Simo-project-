import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");

  return (
    <nav className="flex gap-6 bg-black p-4 text-white mt-7">
      <button
        onClick={() => setActive("home")}
        className={`font-semibold transition ${
          active === "home"
            ? "text-blue-400 border-b-2 border-blue-400"
            : "text-white"
        }`}
      >
        Home
      </button>

      <button
        onClick={() => setActive("about")}
        className={`font-semibold transition ${
          active === "about"
            ? "text-blue-400 border-b-2 border-blue-400"
            : "text-white"
        }`}
      >
        About
      </button>

      <button
        onClick={() => setActive("contact")}
        className={`font-semibold transition ${
          active === "contact"
            ? "text-blue-400 border-b-2 border-blue-400"
            : "text-white"
        }`}
      >
        Contact
      </button>
    </nav>
  );
}