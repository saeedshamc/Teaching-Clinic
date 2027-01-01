// Architecture & Real Estate Viewer — floor plans, 3D walkthroughs,
// property listing integration, measurement tools.

export interface FloorPlan {
  id: string;
  name: string;
  rooms: Room[];
  dimensions: { width: number; depth: number; height: number }; // meters
}

export interface Room {
  id: string;
  name: string;
  type: 'living' | 'bedroom' | 'kitchen' | 'bathroom' | 'office' | 'other';
  area: number; // m²
  position: { x: number; z: number }; // relative to plan origin
  size: { width: number; depth: number };
}

export interface Property {
  id: string;
  title: string;
  address: string;
  price: number;
  currency: string;
  bedrooms: number;
  bathrooms: number;
  area: number; // m²
  floorPlans: FloorPlan[];
  images: string[];
  features: string[];
}

// Calculate room area
export function roomArea(room: Room): number {
  return room.size.width * room.size.depth;
}

// Total property area
export function totalArea(floorPlan: FloorPlan): number {
  return floorPlan.rooms.reduce((sum, room) => sum + roomArea(room), 0);
}

// Room at position (for click detection)
export function roomAtPosition(floorPlan: FloorPlan, x: number, z: number): Room | null {
  for (const room of floorPlan.rooms) {
    const halfW = room.size.width / 2;
    const halfD = room.size.depth / 2;
    if (Math.abs(x - room.position.x) <= halfW && Math.abs(z - room.position.z) <= halfD) {
      return room;
    }
  }
  return null;
}

// Floor plan → 3D boxes
export function floorPlanTo3D(floorPlan: FloorPlan): { room: Room; box: { x: number; z: number; w: number; d: number; h: number } }[] {
  return floorPlan.rooms.map(room => ({
    room,
    box: {
      x: room.position.x,
      z: room.position.z,
      w: room.size.width,
      d: room.size.depth,
      h: floorPlan.dimensions.height,
    },
  }));
}

// Property listing card
export function propertyCardHTML(property: Property): string {
  const firstPlan = property.floorPlans[0];
  return `
<article class="property-card">
  <img src="${property.images[0]}" alt="${property.title}">
  <h3>${property.title}</h3>
  <p class="address">${property.address}</p>
  <p class="price">${property.currency} ${property.price.toLocaleString()}</p>
  <div class="specs">
    <span>${property.bedrooms} bed</span>
    <span>${property.bathrooms} bath</span>
    <span>${property.area} m²</span>
  </div>
  ${firstPlan ? `<p class="plan">${firstPlan.name} — ${totalArea(firstPlan)} m²</p>` : ''}
</article>
`.trim();
}

// Search/filter properties
export function filterProperties(properties: Property[], filters: {
  minPrice?: number; maxPrice?: number; minBeds?: number; minArea?: number; query?: string;
}): Property[] {
  return properties.filter(p => {
    if (filters.minPrice && p.price < filters.minPrice) return false;
    if (filters.maxPrice && p.price > filters.maxPrice) return false;
    if (filters.minBeds && p.bedrooms < filters.minBeds) return false;
    if (filters.minArea && p.area < filters.minArea) return false;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      if (!p.title.toLowerCase().includes(q) && !p.address.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

// Sort properties
export function sortProperties(properties: Property[], by: 'price' | 'area' | 'beds'): Property[] {
  return [...properties].sort((a, b) => {
    if (by === 'price') return a.price - b.price;
    if (by === 'area') return b.area - a.area;
    return b.bedrooms - a.bedrooms;
  });
}

// Measurement tool — distance between two points
export function measureDistance(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number {
  return Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2 + (b.z - a.z) ** 2);
}
