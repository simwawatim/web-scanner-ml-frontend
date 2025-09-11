"use client";

import React, { useState } from "react";

interface ScanRequest {
  target: string;
  ports: string;
  scan_type: string;
  extra_args: string;
}

const VulnerabilityScannerUI = () => {
  const [method, setMethod] = useState("POST");
  const [url, setUrl] = useState("http://localhost:5000/scan");
  const [request, setRequest] = useState<ScanRequest>({
    target: "192.168.1.37",
    ports: "",
    scan_type: "script",
    extra_args: "",
  });
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ScanRequest[]>([]);

  const handleSend = async () => {
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));

      // Save request to history
      setHistory([request, ...history]);
    } catch (err: any) {
      setResponse(`Error: ${err.message || err}`);
    } finally {
      setLoading(false);
    }
  };

  const selectHistory = (req: ScanRequest) => {
    setRequest(req);
  };

  return (
    <div className="flex h-screen bg-gray-100">

    
      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col gap-6">
        {/* Request Panel */}
        <div className="bg-white rounded-lg shadow p-4 flex flex-col gap-4">
          <h2 className="text-lg font-bold">Vulnerability Scan Request</h2>

          <div className="flex gap-2">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="px-3 py-2 border rounded bg-gray-100"
            >
              <option>GET</option>
              <option>POST</option>
            </select>

            <input
              type="text"
              placeholder="Enter scan URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 px-3 py-2 border rounded"
            />

            <button
              onClick={handleSend}
              disabled={loading}
              className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-700 transition"
            >
              {loading ? "Scanning..." : "Send"}
            </button>
          </div>

          {method !== "GET" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Target IP or URL"
                value={request.target}
                onChange={(e) => setRequest({ ...request, target: e.target.value })}
                className="px-3 py-2 border rounded"
              />
              <input
                type="text"
                placeholder="Ports (optional)"
                value={request.ports}
                onChange={(e) => setRequest({ ...request, ports: e.target.value })}
                className="px-3 py-2 border rounded"
              />
              <select
                value={request.scan_type}
                onChange={(e) => setRequest({ ...request, scan_type: e.target.value })}
                className="px-3 py-2 border rounded bg-gray-100"
              >
                <option value="script">Script</option>
                <option value="tcp">TCP</option>
                <option value="udp">UDP</option>
              </select>
              <input
                type="text"
                placeholder="Extra args (optional)"
                value={request.extra_args}
                onChange={(e) => setRequest({ ...request, extra_args: e.target.value })}
                className="px-3 py-2 border rounded"
              />
            </div>
          )}
        </div>

        {/* Response Panel */}
        <div className="bg-gray-900 text-white rounded-lg shadow p-4 flex-1 overflow-auto">
          <h3 className="font-bold mb-2">Response:</h3>
          <pre className="whitespace-pre-wrap break-words">
            {response || "No response yet..."}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default VulnerabilityScannerUI;
