/**
 * @flow
 */

import iterationDecorator from './util/iterationDecorator';
import AXObjects from './etc/objects';

type TAXObjectsTuple = [AXObjectName, AXObjectModelDefinition];
type TAXObjects = Array<TAXObjectsTuple>;

const AXObjectsMap: TAXObjectQueryMap<
  TAXObjects,
  AXObjectName,
  AXObjectModelDefinition,
> = {
  entries: function (): TAXObjects {
    return AXObjects;
  },
  forEach: function (
    fn: (AXObjectModelDefinition, AXObjectName, TAXObjects) => void,
    thisArg: any = null,
  ): void {
    for (let [key, values] of AXObjects) {
      fn.call(thisArg, values, key, AXObjects);
    }
  },
  get: function (key: AXObjectName): ?AXObjectModelDefinition {
    const item = AXObjects.find(tuple => (tuple[0] === key) ? true : false);
    return item && item[1];
  },
  has: function (key: AXObjectName): boolean {
    return !!AXObjectsMap.get(key);
  },
  keys: function (): Array<AXObjectName> {
    return AXObjects.map(([key]) => key);
  },
  values: function (): Array<AXObjectModelDefinition> {
    return AXObjects.map(([, values]) => values);
  }
};

export default (
  iterationDecorator(
    AXObjectsMap,
    AXObjectsMap.entries(),
  ): TAXObjectQueryMap<TAXObjects, AXObjectName, AXObjectModelDefinition>
);
