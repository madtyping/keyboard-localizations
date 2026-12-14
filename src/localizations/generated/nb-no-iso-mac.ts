// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/nb-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './nb-no-iso-mac.json';

export const nbNoIsoMac: KeyboardLayout = {
  id: 'nb-no-iso-mac', label: "Norwegian Bokmål · ISO (macOS)",
  languageCode: 'nb-no', language: "Norwegian Bokmål", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
