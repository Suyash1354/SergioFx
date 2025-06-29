// src/components/Loader.jsx
import React from "react";

export default function Loader() {
  return (
    <div
      id="loader-bg"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#271E20] opacity-100 transition-opacity duration-700"
    >
      <img
        src="/aizen-loader.gif"
        alt="Loading..."
        className="w-48 h-auto"
      />
    </div>
  );
}
