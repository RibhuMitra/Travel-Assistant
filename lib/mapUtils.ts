export function getRandomCoordinates() {
  const lat = 20 + Math.random() * 10;
  const lng = 70 + Math.random() * 10;
  return [lat, lng] as [number, number];
}
