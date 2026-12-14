// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/ur-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiMacPhysicalLayout} from '../../physicalLayouts/ansiMac';
import data from './ur-pk-ansi-mac.json';

export const urPkAnsiMac: KeyboardLayout = {
  id: 'ur-pk-ansi-mac', label: "Urdu · ANSI (macOS)",
  languageCode: 'ur-pk', language: "Urdu", os: 'mac',
  physical: ansiMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
