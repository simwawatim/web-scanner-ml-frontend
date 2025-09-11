"use client";

import React, { useState, useEffect } from "react";
const SidenavComp = () => {
  return (
    <nav className="bg-gray-900 h-screen fixed top-0 left-0 min-w-[250px] py-6 px-4">
      <div className="relative">
        <a href="/">
          <img
            src="https://readymadeui.com/readymadeui.svg"
            alt="logo"
            className="w-[150px]"
          />
        </a>
      </div>

      <div className="overflow-auto py-6 h-full mt-4">
        <ul className="space-y-2">
          <li>
            <a
              href="/home"
              className="text-white font-medium hover:text-white hover:bg-indigo-500 text-[15px] flex items-center rounded px-4 py-2 transition-all"
            >
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a
              href="/vulnerability"
              className="text-white font-medium hover:text-white hover:bg-indigo-500 text-[15px] flex items-center rounded px-4 py-2 transition-all"
            >
              <span>Vulnerability Scanner</span>
            </a>
          </li>
          <li>
            <a
              href="/profile"
              className="text-white font-medium hover:text-white hover:bg-indigo-500 text-[15px] flex items-center rounded px-4 py-2 transition-all"
            >
              <span>Profile</span>
            </a>
          </li>
          <li>
            <a
              href="/"
              className="text-white font-medium hover:text-white hover:bg-indigo-500 text-[15px] flex items-center rounded px-4 py-2 transition-all"
            >
              <span>Logout</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

type ScanResult = { id: number; title: string; detail: string };

const VulnerabilityScanner = () => {
  const [ip, setIp] = useState("");
  const [results, setResults] = useState<ScanResult[]>([]);

  const handleScan = () => {
    if (!ip) return alert("Please enter an IP address");

    const mockResults = [
      { id: 1, title: "Open Port Detected", detail: `Port 22 is open on ${ip}` },
      { id: 2, title: "Weak Password Found", detail: `SSH password on ${ip} is weak` },
      { id: 3, title: "Outdated Software", detail: `Server on ${ip} is running outdated Apache` },
    ];

    setResults(mockResults);
    setIp("");
  };

  return (
    <div className="ml-[250px] p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Vulnerability Scanner</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter IP address"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="p-2 flex-1 border border-gray-300 rounded"
        />
        <button
          onClick={handleScan}
          className="bg-indigo-500 text-white px-4 rounded hover:bg-indigo-600 transition"
        >
          Scan
        </button>
      </div>

      <div className="space-y-4">
        {results.map((res) => (
          <div key={res.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{res.title}</h3>
            <p>{res.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <>
      <SidenavComp />
      <VulnerabilityScanner />
    </>
  );
};

export default App;
