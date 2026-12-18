// Modified from https://github.com/A11yance/axobject-query
/** @import { AXObjectModelRelationConcept, AXObjectName } from './types.js' */
import { create_map } from './util/create_map.js';
import AXObjects from './AXObjectsMap.js';

/**
 * Lists each AXObject with the HTML concepts related to it
 */
function axobject_elements() {
	/** @type {Array<[AXObjectName, AXObjectModelRelationConcept[]]>} */
	const entries = [];

	for (const [name, definition] of AXObjects.entries()) {
		for (const relation of definition.relatedConcepts) {
			if (relation.module !== 'HTML' || !relation.concept) continue;

			let entry = entries.find(([key]) => key === name);
			if (!entry) {
				entry = [name, []];
				entries.push(entry);
			}
			entry[1].push(relation.concept);
		}
	}

	return entries;
}

export default /*#__PURE__*/ create_map(/*#__PURE__*/ axobject_elements());
