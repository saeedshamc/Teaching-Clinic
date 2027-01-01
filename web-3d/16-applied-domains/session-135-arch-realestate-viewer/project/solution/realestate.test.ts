import { describe, it, expect } from 'vitest';
import { roomArea, totalArea, roomAtPosition, floorPlanTo3D, propertyCardHTML, filterProperties, sortProperties, measureDistance, type FloorPlan, type Property } from './realestate.js';

const plan: FloorPlan = {
  id: 'plan1', name: '1BR Apartment',
  dimensions: { width: 10, depth: 8, height: 2.8 },
  rooms: [
    { id: 'living', name: 'Living Room', type: 'living', area: 20, position: { x: -2, z: 0 }, size: { width: 6, depth: 5 } },
    { id: 'bed', name: 'Bedroom', type: 'bedroom', area: 12, position: { x: 3, z: -1 }, size: { width: 4, depth: 4 } },
    { id: 'bath', name: 'Bathroom', type: 'bathroom', area: 4, position: { x: 3, z: 2.5 }, size: { width: 2, depth: 2 } },
  ],
};

const property: Property = {
  id: 'prop1', title: 'Downtown Loft', address: '123 Main St',
  price: 450000, currency: 'USD', bedrooms: 1, bathrooms: 1, area: 60,
  floorPlans: [plan], images: ['/p1.jpg'], features: ['balcony', 'gym'],
};

describe('room calculations', () => {
  it('calculates room area', () => {
    expect(roomArea(plan.rooms[0])).toBe(30); // 6*5
  });
  it('calculates total area', () => {
    expect(totalArea(plan)).toBe(30 + 16 + 4);
  });
});

describe('room detection', () => {
  it('finds room at position', () => {
    const room = roomAtPosition(plan, -2, 0);
    expect(room?.name).toBe('Living Room');
  });
  it('returns null for empty space', () => {
    expect(roomAtPosition(plan, 10, 10)).toBeNull();
  });
});

describe('3D conversion', () => {
  it('converts floor plan to 3D boxes', () => {
    const boxes = floorPlanTo3D(plan);
    expect(boxes).toHaveLength(3);
    expect(boxes[0].box.h).toBe(2.8);
  });
});

describe('property card', () => {
  it('generates property HTML', () => {
    const html = propertyCardHTML(property);
    expect(html).toContain('Downtown Loft');
    expect(html).toContain('450,000');
    expect(html).toContain('1 bed');
  });
});

describe('filtering', () => {
  const properties = [
    property,
    { ...property, id: 'p2', title: 'Suburban House', price: 300000, bedrooms: 3, area: 120 },
    { ...property, id: 'p3', title: 'Studio', price: 150000, bedrooms: 0, area: 30 },
  ];
  it('filters by price range', () => {
    const result = filterProperties(properties, { minPrice: 200000, maxPrice: 400000 });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p2');
  });
  it('filters by bedrooms', () => {
    const result = filterProperties(properties, { minBeds: 2 });
    expect(result[0].bedrooms).toBe(3);
  });
  it('filters by search query', () => {
    const result = filterProperties(properties, { query: 'studio' });
    expect(result[0].id).toBe('p3');
  });
});

describe('sorting', () => {
  const properties = [
    { ...property, price: 500000 },
    { ...property, id: 'p2', price: 200000 },
  ];
  it('sorts by price ascending', () => {
    const sorted = sortProperties(properties, 'price');
    expect(sorted[0].price).toBe(200000);
  });
});

describe('measurement', () => {
  it('calculates distance', () => {
    const d = measureDistance({ x: 0, y: 0, z: 0 }, { x: 3, y: 4, z: 0 });
    expect(d).toBe(5);
  });
});
