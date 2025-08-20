export default function Legend() {
  return (
    <div className="absolute bottom-4 right-4 bg-white shadow-lg rounded-lg p-3 text-sm">
      <p className="font-bold">Legend</p>
      <ul className="mt-2 space-y-1">
        <li>📍 City</li>
        <li>🛣️ Route</li>
        <li>🏞️ Landmark</li>
      </ul>
    </div>
  );
}
