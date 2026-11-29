import { useEffect, useState } from "react";

export default function Loading() {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>
        {isSlow
          ? "Still working on it. Thank you for waiting!"
          : "Writing your ad..."}
      </p>
    </div>
  );
}