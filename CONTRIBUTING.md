# Contributing

## Changing the AXObject data

`src/etc/objects.js` is generated from `scripts/axmodel.json`. To change an AXObject, edit `scripts/axmodel.json`, then run:

```bash
node ./scripts/buildModelModules.js
```

and commit both files.
