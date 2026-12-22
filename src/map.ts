// The SVG coastline and the HTML pins must use the same extent.
export const bounds = { west: 11, east: 42, north: 59, south: 44 };

export function mapPosition(lon: number, lat: number) {
  const { west, east, north, south } = bounds;
  return {
    x: (lon - west) / (east - west),
    y: (north - lat) / (north - south),
  };
}
