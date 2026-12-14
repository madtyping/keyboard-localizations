// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/uk-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './uk-ua-iso-mac.json';

export const ukUaIsoMac: KeyboardLayout = {
  id: 'uk-ua-iso-mac', label: "Ukrainian · ISO (macOS)",
  languageCode: 'uk-ua', language: "Ukrainian", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
