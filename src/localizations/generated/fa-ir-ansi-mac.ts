// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/fa-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiMacPhysicalLayout} from '../../physicalLayouts/ansiMac';
import data from './fa-ir-ansi-mac.json';

export const faIrAnsiMac: KeyboardLayout = {
  id: 'fa-ir-ansi-mac', label: "Persian · ANSI (macOS)",
  languageCode: 'fa-ir', language: "Persian", os: 'mac',
  physical: ansiMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
