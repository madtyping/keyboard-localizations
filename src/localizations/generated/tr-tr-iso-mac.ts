// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/tr-t-k0-osx-qwerty.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './tr-tr-iso-mac.json';

export const trTrIsoMac: KeyboardLayout = {
  id: 'tr-tr-iso-mac', label: "Turkish QWERTY · ISO (macOS)",
  languageCode: 'tr-tr', language: "Turkish", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
