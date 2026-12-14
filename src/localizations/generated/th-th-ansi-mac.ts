// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/th-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiMacPhysicalLayout} from '../../physicalLayouts/ansiMac';
import data from './th-th-ansi-mac.json';

export const thThAnsiMac: KeyboardLayout = {
  id: 'th-th-ansi-mac', label: "Thai · ANSI (macOS)",
  languageCode: 'th-th', language: "Thai", os: 'mac',
  physical: ansiMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
