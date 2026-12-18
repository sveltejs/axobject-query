import { expectTypeOf, test } from 'vitest';
import type * as declared from '../../src/index.js';
import AXObjectElements from '../../src/AXObjectElementMap.js';
import AXObjectRoles from '../../src/AXObjectRoleMap.js';
import AXObjects from '../../src/AXObjectsMap.js';
import elementAXObjects from '../../src/elementAXObjectMap.js';

test('the source matches the declared types', () => {
	expectTypeOf(AXObjectElements).toEqualTypeOf<typeof declared.AXObjectElements>();
	expectTypeOf(AXObjectRoles).toEqualTypeOf<typeof declared.AXObjectRoles>();
	expectTypeOf(AXObjects).toEqualTypeOf<typeof declared.AXObjects>();
	expectTypeOf(elementAXObjects).toEqualTypeOf<typeof declared.elementAXObjects>();
});
