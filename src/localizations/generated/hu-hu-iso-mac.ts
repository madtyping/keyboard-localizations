// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/hu-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './hu-hu-iso-mac.json';

export const huHuIsoMac: KeyboardLayout = {
  id: 'hu-hu-iso-mac', label: "Hungarian · ISO (macOS)",
  languageCode: 'hu-hu', language: "Hungarian", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
