import { describe, expect, it } from 'vitest';
// The browser and the solver tests share the same small, standalone ES module.
import { puzzle, sail, route, dawn, light } from '../../public/originals/logic.js';

describe('Pixuvo Originals', () => {
  for (let level = 1; level <= 12; level++) {
    it('can finish both boards with hints from level ' + level, () => {
      const orchard = puzzle('glow-orchard', level);
      const tide = puzzle('tide-courier', level);
      if (!('port' in tide)) throw new Error('Expected a sea board');
      let lights = orchard.state;
      let boat = tide.state;
      if (level === 1) {
        expect(orchard.solution).toEqual([5, 7]);
        expect(tide.solution).toEqual([3, 1, 0, 3]);
      }
      for (let i = orchard.solution.length; i; i--) {
        const path = dawn(lights, orchard.n)!;
        expect(path.length).toBe(i);
        lights = light(lights, path[0], orchard.n);
      }
      for (let i = tide.solution.length; i; i--) {
        const path = route(tide, boat)!;
        expect(path.length).toBe(i);
        boat = sail(tide, boat, path[0]);
      }
      expect(lights).toBe((1 << (orchard.n * orchard.n)) - 1);
      expect(boat).toEqual([tide.port, (1 << tide.cargo.length) - 1]);
    });
  }
});
