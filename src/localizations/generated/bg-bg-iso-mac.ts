// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/bg-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './bg-bg-iso-mac.json';

export const bgBgIsoMac: KeyboardLayout = {
  id: 'bg-bg-iso-mac', label: "Bulgarian · ISO (macOS)",
  languageCode: 'bg-bg', language: "Bulgarian", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
