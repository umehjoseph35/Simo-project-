import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import opening from "./Images/opening.png";

export default function Opening() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/registration");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="w-full h-dvh flex items-center justify-center bg-sky-100/30">
      <img className="w-40" src={opening} alt="opening" />
    </div>
  );
}