// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/sv-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './sv-se-iso-mac.json';

export const svSeIsoMac: KeyboardLayout = {
  id: 'sv-se-iso-mac', label: "Swedish · ISO (macOS)",
  languageCode: 'sv-se', language: "Swedish", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
