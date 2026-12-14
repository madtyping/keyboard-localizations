// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/fa-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './fa-ir-ansi-windows.json';

export const faIrAnsiWindows: KeyboardLayout = {
  id: 'fa-ir-ansi-windows', label: "Persian (Iran) · ANSI (Windows)",
  languageCode: 'fa-ir', language: "Persian", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
