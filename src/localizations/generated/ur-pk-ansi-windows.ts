// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/ur-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './ur-pk-ansi-windows.json';

export const urPkAnsiWindows: KeyboardLayout = {
  id: 'ur-pk-ansi-windows', label: "Urdu (Pakistan) · ANSI (Windows)",
  languageCode: 'ur-pk', language: "Urdu", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
