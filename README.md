# @sveltejs/axobject-query

Programmatic access to an approximate model of Chrome's [AXObject](https://chromium.googlesource.com/chromium/src/+/main/third_party/blink/renderer/modules/accessibility/ax_object.h) types, mapped to their HTML and [WAI-ARIA 1.1](https://www.w3.org/TR/wai-aria-1.1/#roles) concepts.

## Installation

```bash
npm install @sveltejs/axobject-query
```

It needs Node 18 or later.

## Usage

The package exports four maps:

```js
import {
  AXObjects,
  AXObjectElements,
  AXObjectRoles,
  elementAXObjects
} from '@sveltejs/axobject-query';
```

Each map has the same read-only interface, typed in `src/types.d.ts`:

```ts
interface QueryMap<K, V> {
  entries(): Array<[K, V]>;
  forEach(fn: (value: V, key: K, entries: Array<[K, V]>) => void, thisArg?: any): void;
  get(key: K): V | undefined;
  has(key: K): boolean;
  keys(): K[];
  values(): V[];
  [Symbol.iterator](): Iterator<[K, V]>;
}
```

### `AXObjects`

AXObject names mapped to their definitions. `relatedConcepts` lists the HTML and ARIA concepts each one maps to:

```js
AXObjects.get('CheckBoxRole');
// {
//   relatedConcepts: [
//     { module: 'ARIA', concept: { name: 'checkbox' } },
//     { module: 'HTML', concept: { name: 'input', attributes: [{ name: 'type', value: 'checkbox' }] } }
//   ],
//   type: 'widget'
// }
```

`type` loosely associates the AXObject with the `window`, `structure` and `widget` abstract roles in ARIA. `DivRole` has the type `generic`, which ARIA doesn't define, because divs are used as generic containers.

### `AXObjectElements`

AXObject names mapped to the HTML concepts related to them:

```js
AXObjectElements.get('HeadingRole');
// [{ name: 'h1' }, { name: 'h2' }, { name: 'h3' }, { name: 'h4' }, { name: 'h5' }, { name: 'h6' }]
```

### `AXObjectRoles`

AXObject names mapped to the ARIA concepts related to them:

```js
AXObjectRoles.get('CellRole'); // [{ name: 'cell' }, { name: 'gridcell' }]
```

### `elementAXObjects`

HTML concepts mapped to the AXObjects related to them. `get` compares a concept's `name` and `attributes` by value, so you can pass a new object:

```js
elementAXObjects.get({ name: 'select' }); // ['ComboBoxRole', 'ListBoxRole']
elementAXObjects.get({ name: 'input', attributes: [{ name: 'type', value: 'checkbox' }] });
// ['CheckBoxRole', 'SwitchRole']
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Acknowledgments

We want to thank [J. Renée Beach](https://github.com/jessebeach) and the other [contributors](https://github.com/A11yance/axobject-query/graphs/contributors) for their original work on [`axobject-query`](https://github.com/A11yance/axobject-query), which this package is forked from.

This fork modifies the original: the source is plain JavaScript with JSDoc types instead of Flow, and the package ships as ESM only, with no build step. Files changed from the original say so in their first comment.

## License

Copyright (c) 2021 A11yance

Copyright (c) 2026 The Svelte Team
