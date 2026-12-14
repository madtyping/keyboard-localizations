// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/te-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiMacPhysicalLayout} from '../../physicalLayouts/ansiMac';
import data from './te-in-ansi-mac.json';

export const teInAnsiMac: KeyboardLayout = {
  id: 'te-in-ansi-mac', label: "Telugu · ANSI (macOS)",
  languageCode: 'te-in', language: "Telugu", os: 'mac',
  physical: ansiMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
