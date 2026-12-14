// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/ro-t-k0-osx-extended.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './ro-ro-iso-mac.json';

export const roRoIsoMac: KeyboardLayout = {
  id: 'ro-ro-iso-mac', label: "Romanian Standard · ISO (macOS)",
  languageCode: 'ro-ro', language: "Romanian", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
