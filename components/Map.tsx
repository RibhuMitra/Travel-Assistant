"use client";

import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ✅ Custom marker icons
const startIcon = L.icon({
  iconUrl:
    "https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@master/img/marker-icon-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [0, -40],
});

const endIcon = L.icon({
  iconUrl:
    "https://cdn.jsdelivr.net/gh/pointhi/leaflet-color-markers@master/img/marker-icon-red.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [0, -40],
});

// 🔹 Default center (New Delhi)
const defaultCenter: [number, number] = [28.6139, 77.209];

export default function Map() {
  const [city1, setCity1] = useState("");
  const [city2, setCity2] = useState("");
  const [route, setRoute] = useState<[number, number][]>([]);
  const [distance, setDistance] = useState<number | null>(null);

  const apiKey =
    process.env.NEXT_PUBLIC_ORS_API_KEY as string; // ⬅️ replace with env variable later

  // Convert city → coords
  async function geocodeCity(city: string) {
    const res = await fetch(
      `https://api.openrouteservice.org/geocode/search?api_key=${apiKey}&text=${encodeURIComponent(
        city
      )}`
    );
    const data = await res.json();
    if (data.features && data.features.length > 0) {
      return data.features[0].geometry.coordinates; // [lng, lat]
    }
    return null;
  }

  // Fetch route
  async function fetchRoute() {
    if (!city1 || !city2) return;

    const startCoords = await geocodeCity(city1);
    const endCoords = await geocodeCity(city2);

    if (!startCoords || !endCoords) {
      alert("Could not find one of the cities!");
      return;
    }

    const res = await fetch(
      `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${apiKey}&start=${startCoords[0]},${startCoords[1]}&end=${endCoords[0]},${endCoords[1]}`
    );
    const data = await res.json();

    if (data.features && data.features.length > 0) {
      const coords = data.features[0].geometry.coordinates.map(
        (c: [number, number]) => [c[1], c[0]] // Leaflet wants [lat, lng]
      );
      setRoute(coords);

      const distMeters = data.features[0].properties.segments[0].distance;
      setDistance(distMeters / 1000);
    }
  }

  return (
    <div className="flex flex-col w-full h-full p-4 gap-4">
      {/* 🔹 Search Form */}
      <div className="flex gap-4 items-center">
        <input
          type="text"
          placeholder="Enter first city"
          value={city1}
          onChange={(e) => setCity1(e.target.value)}
          className="border rounded px-3 py-2 w-48"
        />
        <input
          type="text"
          placeholder="Enter second city"
          value={city2}
          onChange={(e) => setCity2(e.target.value)}
          className="border rounded px-3 py-2 w-48"
        />
        <button
          onClick={fetchRoute}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Find Route
        </button>
      </div>

      {/* 🔹 Distance Info */}
      {distance && (
        <p className="text-lg font-semibold text-gray-700">
          🚗 Shortest Distance:{" "}
          <span className="text-blue-600">{distance.toFixed(2)} km</span>
        </p>
      )}

      {/* 🔹 Map */}
      <div className="flex-1 rounded-2xl overflow-hidden shadow-lg">
        <MapContainer
          center={defaultCenter}
          zoom={5}
          zoomControl={false} // ⬅️ removes zoom buttons
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />

          {/* Start + End Markers */}
          {route.length > 0 && (
            <>
              <Marker position={route[0]} icon={startIcon}>
                <Popup>
                  <b>{city1}</b> (Start Point)
                </Popup>
              </Marker>
              <Marker position={route[route.length - 1]} icon={endIcon}>
                <Popup>
                  <b>{city2}</b> (Destination)
                </Popup>
              </Marker>
            </>
          )}

          {/* Route Polyline */}
          {route.length > 0 && (
            <Polyline
              positions={route}
              pathOptions={{ color: "blue", weight: 5, opacity: 0.8 }}
            />
          )}
        </MapContainer>
      </div>
    </div>
  );
}
