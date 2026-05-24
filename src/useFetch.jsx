import {
  useEffect,
  useState
} from "react";

export function useFetch(url) {
  const [data,
    setData] = useState(null);
  const [loading,
    setLoading] = useState(true);

  useEffect(() => {
    setLoading(true); // ✅ start loading

    const timer = setTimeout(() => {
      fetch(url)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false); // ✅ stop loading
      });
    }, 2000); // delay 3 seconds (custom loading effect)
    return () => clearTimeout(timer)
  }, [url]);

  return {
    data,
    loading
  };
}