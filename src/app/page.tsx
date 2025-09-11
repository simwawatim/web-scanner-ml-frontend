"use client";

import React, { useState, useEffect } from "react";

const Welcome = ({ navigateToHome }: { navigateToHome: () => void }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-black overflow-hidden">
      {/* Cyber animation background */}
      <div className="absolute inset-0">
        <div className="w-full h-full animate-pulse bg-gradient-to-r from-green-900 via-green-700 to-green-900 opacity-20"></div>
        <div className="absolute w-full h-full">
          {/* Optional: Falling code effect */}
          <div className="text-green-500 font-mono text-xs opacity-30 animate-fall">
            {"01 10 11 00 10 01 11 10 01 10 11 00 10 01 11 10 ".repeat(20)}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-green-400 mb-6 animate-pulse">
          Welcome to Vulnerability Scanner
        </h1>

        <button
          type="button"
          className={`flex items-center px-6 py-3 text-white font-semibold rounded-lg shadow-md ${
            loading
              ? "bg-indigo-500 cursor-not-allowed"
              : "bg-indigo-500 hover:bg-indigo-600 cursor-pointer"
          } focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75`}
          disabled={loading}
          onClick={navigateToHome}
        >
          {loading && (
            <svg
              className="w-5 h-5 mr-3 animate-spin text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          )}
          {loading ? "Processing…" : "Go to Home"}
        </button>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
        .animate-fall {
          animation: fall 5s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Welcome;
