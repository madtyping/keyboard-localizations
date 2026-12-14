// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/pl-t-k0-osx-extended.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './pl-pl-iso-mac.json';

export const plPlIsoMac: KeyboardLayout = {
  id: 'pl-pl-iso-mac', label: "Polish Pro · ISO (macOS)",
  languageCode: 'pl-pl', language: "Polish", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
