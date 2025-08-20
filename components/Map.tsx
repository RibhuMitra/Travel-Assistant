"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function Map() {
  const [route, setRoute] = useState<[number, number][]>([]);

  useEffect(() => {
    async function fetchRoute() {
      const apiKey =
        "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6Ijg4NWNmMTI3MDA1NzQxYjY5MTI1ZjQ1NjQ2YTRhYTMyIiwiaCI6Im11cm11cjY0In0=";
      const response = await fetch(
        `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${apiKey}&start=77.2090,28.6139&end=78.0081,27.1767`
      );
      const data = await response.json();

      // Convert [lng, lat] to [lat, lng] for Leaflet
      const coordinates = data.features[0].geometry.coordinates.map(
        (coord: [number, number]) => [coord[1], coord[0]]
      );
      setRoute(coordinates);
    }
    fetchRoute();
  }, []);

  // 🔹 Custom marker icons
  const delhiIcon = new L.Icon({
    iconUrl:
      "https://cdn-icons-png.flaticon.com/512/684/684908.png", // red pin
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -35],
  });

  const agraIcon = new L.Icon({
    iconUrl:
      "https://cdn-icons-png.flaticon.com/512/684/684908.png", // you can use diff. color if you want
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -35],
    className: "agra-marker",
  });

  return (
    <MapContainer
      center={[28.6139, 77.2090]} // New Delhi
      zoom={6}
      style={{ height: "100%", width: "100%" }}
    >
      {/* Base Map */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />

      {/* Markers */}
      <Marker position={[28.6139, 77.2090]} icon={delhiIcon}>
        <Popup>
          🏙️ <b>New Delhi</b> <br /> Starting Point
        </Popup>
      </Marker>

      <Marker position={[27.1767, 78.0081]} icon={agraIcon}>
        <Popup>
          🕌 <b>Agra</b> <br /> Destination
        </Popup>
      </Marker>

      {/* Shortest Highway Route */}
      {route.length > 0 && (
        <Polyline positions={route} pathOptions={{ color: "blue", weight: 4 }} />
      )}
    </MapContainer>
  );
}
