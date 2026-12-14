// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/bn-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiMacPhysicalLayout} from '../../physicalLayouts/ansiMac';
import data from './bn-bd-ansi-mac.json';

export const bnBdAnsiMac: KeyboardLayout = {
  id: 'bn-bd-ansi-mac', label: "Bangla · ANSI (macOS)",
  languageCode: 'bn-bd', language: "Bangla", os: 'mac',
  physical: ansiMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
