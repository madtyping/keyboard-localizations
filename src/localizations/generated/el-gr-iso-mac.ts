// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/el-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './el-gr-iso-mac.json';

export const elGrIsoMac: KeyboardLayout = {
  id: 'el-gr-iso-mac', label: "Greek · ISO (macOS)",
  languageCode: 'el-gr', language: "Greek", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
