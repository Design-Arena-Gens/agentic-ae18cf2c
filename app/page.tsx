"use client";

import { useState } from "react";

const platforms = [
  "Read the Gotham Star",
  "Use Amazon.com",
  "Use Instagram",
  "Use Tik Tok",
  "Use Facebook",
  "Use Bluesky",
  "Use YouTube",
  "Use NBC",
  "Use The Washington Post",
  "Use WhatsApp",
  "Use Pinterest",
  "Use Threads",
  "Use Telemundo",
  "Use X.com (Formerly Twitter)",
  "Use Google",
  "Use Univision",
  "Use ChatGPT",
  "Use Snapchat",
  "Read the Pawnee Dispatch",
];

const frequencies = [
  "Several times a day",
  "About once a day",
  "A few times a week",
  "About once a week",
  "About once a month or less often",
  "I do not have an account or do not use",
];

export default function Home() {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (platform: string, frequency: string) => {
    setResponses((prev) => ({
      ...prev,
      [platform]: frequency,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Survey responses:", responses);
  };

  const handleReset = () => {
    setResponses({});
    setSubmitted(false);
  };

  const allAnswered = platforms.every((platform) => responses[platform]);

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center">
            <div className="mb-6">
              <svg
                className="mx-auto h-16 w-16 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Thank You!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Your responses have been recorded.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left max-h-96 overflow-y-auto">
              <h3 className="font-semibold text-lg mb-4 text-gray-900">
                Your Responses:
              </h3>
              {platforms.map((platform) => (
                <div key={platform} className="mb-3 pb-3 border-b border-gray-200 last:border-0">
                  <p className="font-medium text-gray-900 text-sm">{platform}</p>
                  <p className="text-indigo-600 text-sm mt-1">
                    {responses[platform]}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={handleReset}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-md"
            >
              Take Survey Again
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3 text-center">
            Platform Usage Survey
          </h1>
          <p className="text-gray-600 text-center text-lg">
            How often do you use the following platforms and services?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold min-w-[200px]">
                      Platform / Service
                    </th>
                    {frequencies.map((freq) => (
                      <th
                        key={freq}
                        className="px-4 py-4 text-center text-xs font-semibold min-w-[120px]"
                      >
                        {freq}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {platforms.map((platform, idx) => (
                    <tr
                      key={platform}
                      className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="px-6 py-4 font-medium text-gray-900 text-sm">
                        {platform}
                      </td>
                      {frequencies.map((frequency) => (
                        <td key={frequency} className="px-4 py-4 text-center">
                          <input
                            type="radio"
                            name={platform}
                            value={frequency}
                            checked={responses[platform] === frequency}
                            onChange={() => handleChange(platform, frequency)}
                            className="h-5 w-5 text-indigo-600 focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                            required
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-700 font-medium">
                  Progress: {Object.keys(responses).length} of {platforms.length} answered
                </p>
                <div className="mt-2 w-64 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${(Object.keys(responses).length / platforms.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={!allAnswered}
                className={`px-8 py-3 rounded-lg font-semibold text-white shadow-lg transition-all ${
                  allAnswered
                    ? "bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Submit Survey
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
