import { useEffect } from "react";

export default function Toast({ message, type, duration, onClose }) {
  const colors = {
    success: "bg-green-700",
    error: "bg-red-800",
    info: "bg-blue-600",
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 flex items-end justify-center pointer-events-none z-50">
      <div
        className={`${colors[type]} text-white px-4 py-2 rounded-lg text-sm shadow-lg opacity-90 animate-fadeInOut`}
      >
        {message}
      </div>
    </div>
  );
}
