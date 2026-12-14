// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/da-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './da-dk-iso-mac.json';

export const daDkIsoMac: KeyboardLayout = {
  id: 'da-dk-iso-mac', label: "Danish · ISO (macOS)",
  languageCode: 'da-dk', language: "Danish", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
