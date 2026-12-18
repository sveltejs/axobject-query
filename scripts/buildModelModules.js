#!/usr/bin/env node

// Modified from https://github.com/A11yance/axobject-query

// Generates src/etc/objects.js from scripts/axmodel.json

import fs from 'node:fs';

const out_file = 'src/etc/objects.js';

// Apache-2.0 section 4(b) requires changed files to say so
const notice = '// Modified from https://github.com/A11yance/axobject-query';

/** @type {Record<string, Record<string, unknown>>} */
const objects = JSON.parse(fs.readFileSync('scripts/axmodel.json', 'utf8'));

// All objects go in one module, because loading one file per object is
// slower to import, as sveltejs/aria-query#30 measured for its roles
const content = [
	notice,
	"/** @type {import('../types.js').AXObjectDefinitions} */",
	'const objects = [',
	...Object.keys(objects).map(
		(name) => `  [${quote(name)}, ${serialize(sort_keys(objects[name]), 1)}],`
	),
	'];',
	'',
	'export default objects;',
	''
].join('\n');

fs.rmSync('src/etc/objects', { recursive: true, force: true });
fs.mkdirSync('src/etc', { recursive: true });
fs.writeFileSync(out_file, content);
console.log(`Wrote ${out_file}`);

/**
 * Sorts the top-level keys of a definition, as the old per-object files did
 * @param {Record<string, unknown>} definition
 */
function sort_keys(definition) {
	return Object.fromEntries(
		Object.keys(definition)
			.sort()
			.map((key) => [key, definition[key]])
	);
}

/**
 * Prints a value as a JavaScript literal, two spaces per level with trailing
 * commas. Duplicate and null array items are left out.
 * @param {unknown} value
 * @param {number} depth
 * @returns {string}
 */
function serialize(value, depth) {
	const indent = '  '.repeat(depth + 1);
	const close = '  '.repeat(depth);

	if (Array.isArray(value)) {
		const items = [...new Set(value)].filter((item) => item != null);
		if (items.length === 0) return '[]';
		return `[\n${items.map((item) => `${indent}${serialize(item, depth + 1)},`).join('\n')}\n${close}]`;
	}

	if (value !== null && typeof value === 'object') {
		const keys = Object.keys(value);
		if (keys.length === 0) return '{}';
		const lines = keys.map((key) => {
			const printed = /^[A-Za-z_$][\w$]*$/.test(key) ? key : quote(key);
			return `${indent}${printed}: ${serialize(/** @type {any} */ (value)[key], depth + 1)},`;
		});
		return `{\n${lines.join('\n')}\n${close}}`;
	}

	if (typeof value === 'string') return quote(value);
	if (typeof value === 'number' || typeof value === 'boolean') return String(value);
	return 'null';
}

/** @param {string} value */
function quote(value) {
	return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}
