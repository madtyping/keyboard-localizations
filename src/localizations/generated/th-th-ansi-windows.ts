// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/th-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './th-th-ansi-windows.json';

export const thThAnsiWindows: KeyboardLayout = {
  id: 'th-th-ansi-windows', label: "Thai Kedmanee · ANSI (Windows)",
  languageCode: 'th-th', language: "Thai", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
