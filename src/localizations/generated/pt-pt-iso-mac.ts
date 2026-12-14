// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/pt-PT-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './pt-pt-iso-mac.json';

export const ptPtIsoMac: KeyboardLayout = {
  id: 'pt-pt-iso-mac', label: "Portuguese (Portugal) · ISO (macOS)",
  languageCode: 'pt-pt', language: "Portuguese (Portugal)", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
