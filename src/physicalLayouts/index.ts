import type {PhysicalLayout} from '../types.js';

import {ansiPhysicalLayout} from './ansi.js';
import {ansiMacPhysicalLayout} from './ansiMac.js';
import {isoPhysicalLayout} from './iso.js';
import {isoMacPhysicalLayout} from './isoMac.js';
import {jisPhysicalLayout} from './jis.js';
import {jisMacPhysicalLayout} from './jisMac.js';
import {abnt2PhysicalLayout} from './abnt2.js';

export {
  ansiPhysicalLayout,
  ansiMacPhysicalLayout,
  isoPhysicalLayout,
  isoMacPhysicalLayout,
  jisPhysicalLayout,
  jisMacPhysicalLayout,
  abnt2PhysicalLayout,
};

export const physicalLayouts: PhysicalLayout[] = [
  ansiPhysicalLayout,
  isoPhysicalLayout,
  ansiMacPhysicalLayout,
  isoMacPhysicalLayout,
  jisPhysicalLayout,
  abnt2PhysicalLayout,
  jisMacPhysicalLayout,
];
