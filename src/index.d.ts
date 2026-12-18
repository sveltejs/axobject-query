import type {
	AXObjectModelDefinition,
	AXObjectModelRelationConcept,
	AXObjectName,
	QueryMap
} from './types.js';

export type * from './types.js';

export const AXObjectElements: QueryMap<AXObjectName, AXObjectModelRelationConcept[]>;
export const AXObjectRoles: QueryMap<AXObjectName, AXObjectModelRelationConcept[]>;
export const AXObjects: QueryMap<AXObjectName, AXObjectModelDefinition>;
export const elementAXObjects: QueryMap<AXObjectModelRelationConcept, AXObjectName[]>;
