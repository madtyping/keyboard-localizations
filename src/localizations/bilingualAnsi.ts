import {ansiPhysicalLayout} from '../physicalLayouts/ansi';
import type {PhysicalLayout} from '../types.js';

export function bilingualAnsi(): PhysicalLayout {
  return {...ansiPhysicalLayout, definition: ansiPhysicalLayout.definition.map(key =>
    /^Key[A-Z]$/.test(key.code) ? {...key, secondaryLabel: key.code.slice(3)} : {...key})};
}
