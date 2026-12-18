import { describe, expect, test } from 'vitest';
import * as index from '../../src/index.js';
import AXObjectElements from '../../src/AXObjectElementMap.js';
import AXObjectRoles from '../../src/AXObjectRoleMap.js';
import AXObjects from '../../src/AXObjectsMap.js';
import elementAXObjects from '../../src/elementAXObjectMap.js';

test('exports each map', () => {
	expect(Object.keys(index).sort()).toEqual([
		'AXObjectElements',
		'AXObjectRoles',
		'AXObjects',
		'elementAXObjects'
	]);
	expect(index.AXObjectElements).toBe(AXObjectElements);
	expect(index.AXObjectRoles).toBe(AXObjectRoles);
	expect(index.AXObjects).toBe(AXObjects);
	expect(index.elementAXObjects).toBe(elementAXObjects);
});

describe.each(Object.entries(index))('%s', (_, m) => {
	const map = /** @type {import('../../src/types.js').QueryMap<unknown, unknown>} */ (m);
	const entries = map.entries();

	test('keys, values, iteration and forEach match entries', () => {
		expect(map.keys()).toEqual(entries.map(([key]) => key));
		expect(map.values()).toEqual(entries.map(([, value]) => value));
		expect([...map]).toEqual(entries);

		/** @type {typeof entries} */
		const seen = [];
		map.forEach((value, key) => seen.push([key, value]));
		expect(seen).toEqual(entries);
	});

	test('has finds every key, even through an equal copy of it', () => {
		for (const [key] of entries) {
			expect(map.has(structuredClone(key))).toBe(true);
		}
	});

	test('spreading into an object does not copy the iterator', () => {
		expect(Object.getOwnPropertySymbols({ ...map })).toEqual([]);
	});
});
