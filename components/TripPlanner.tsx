"use client";
import { useState } from "react";

export default function TripPlanner() {
  const [budget, setBudget] = useState(2000);

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-8 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Trip Planning Preferences
        </h1>
        <p className="text-gray-500">
          Tell us about your dream trip and we'll optimize it for your budget
        </p>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Starting Location
          </label>
          <input
            type="text"
            placeholder="Enter city or DigiPin"
            className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination
          </label>
          <input
            type="text"
            placeholder="Where do you want to go?"
            className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 px-4 py-2"
          />
        </div>
      </div>

      {/* Budget */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Total Budget: ${budget.toLocaleString()}
        </label>
        <input
          type="range"
          min={500}
          max={10000}
          step={100}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-sm text-gray-500 mt-1">
          <span>$500</span>
          <span>$10,000+</span>
        </div>
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Trip Duration
        </label>
        <select className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 px-4 py-2">
          <option>Select duration</option>
          <option>1-3 Days</option>
          <option>4-7 Days</option>
          <option>1-2 Weeks</option>
          <option>2+ Weeks</option>
        </select>
      </div>

      {/* Transport */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preferred Transport
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["Flight", "Train", "Bus", "Car/Road Trip"].map((mode) => (
            <button
              key={mode}
              className="border rounded-lg px-4 py-2 text-gray-700 hover:bg-blue-50 hover:border-blue-400 transition"
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Points of Interest */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Points of Interest
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["Popular Sites", "Hidden Gems", "Cultural", "Adventure"].map((poi) => (
            <button
              key={poi}
              className="border rounded-lg px-4 py-2 text-gray-700 hover:bg-green-50 hover:border-green-400 transition"
            >
              {poi}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <button className="flex-1 bg-gradient-to-r from-blue-500 to-green-400 text-white font-medium py-3 rounded-lg shadow hover:opacity-90 transition">
          Start Planning Trip
        </button>
        <button className="flex-1 border border-blue-400 text-blue-600 font-medium py-3 rounded-lg shadow hover:bg-blue-50 transition">
          Enable ML Optimization
        </button>
      </div>
    </div>
  );
}
