// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/bn-t-k0-windows-qwerty.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './bn-bd-ansi-windows.json';

export const bnBdAnsiWindows: KeyboardLayout = {
  id: 'bn-bd-ansi-windows', label: "Bangla (Bangladesh) · ANSI (Windows)",
  languageCode: 'bn-bd', language: "Bangla", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
