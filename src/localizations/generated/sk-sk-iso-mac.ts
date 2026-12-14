// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/sk-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './sk-sk-iso-mac.json';

export const skSkIsoMac: KeyboardLayout = {
  id: 'sk-sk-iso-mac', label: "Slovak · ISO (macOS)",
  languageCode: 'sk-sk', language: "Slovak", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
