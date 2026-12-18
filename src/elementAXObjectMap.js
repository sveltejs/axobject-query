// Modified from https://github.com/A11yance/axobject-query
/** @import { AXObjectModelRelationConcept, AXObjectModelRelationConceptAttribute, AXObjectName } from './types.js' */
import { create_map } from './util/create_map.js';
import AXObjects from './AXObjectsMap.js';

/**
 * Lists each HTML concept with the AXObjects related to it
 */
function element_axobjects() {
	/** @type {Array<[AXObjectModelRelationConcept, AXObjectName[]]>} */
	const entries = [];

	for (const [name, definition] of AXObjects.entries()) {
		for (const relation of definition.relatedConcepts) {
			const concept = relation.concept;
			if (relation.module !== 'HTML' || !concept) continue;

			const key = JSON.stringify(concept);
			const existing = entries.find((entry) => JSON.stringify(entry[0]) === key);
			const axobjects = existing ? existing[1] : [];

			if (!axobjects.includes(name)) {
				axobjects.push(name);
			}

			if (!existing) {
				entries.push([concept, axobjects]);
			}
		}
	}

	return entries;
}

/**
 * Whether two optional attribute lists have the same names and values in the same order
 * @param {AXObjectModelRelationConceptAttribute[] | undefined} a
 * @param {AXObjectModelRelationConceptAttribute[] | undefined} b
 */
function attributes_equal(a, b) {
	if (a === undefined || b === undefined) return a === b;
	return (
		a.length === b.length &&
		a.every((attribute, i) => attribute.name === b[i].name && attribute.value === b[i].value)
	);
}

// lookups ignore `constraints`, and only compare the name and attributes
export default /*#__PURE__*/ create_map(
	/*#__PURE__*/ element_axobjects(),
	(a, b) => a.name === b.name && attributes_equal(a.attributes, b.attributes)
);
