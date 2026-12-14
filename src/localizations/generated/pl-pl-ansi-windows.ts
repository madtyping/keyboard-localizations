// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/pl-t-k0-windows-extended.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './pl-pl-ansi-windows.json';

export const plPlAnsiWindows: KeyboardLayout = {
  id: 'pl-pl-ansi-windows', label: "Polish (Programmers) · ANSI (Windows)",
  languageCode: 'pl-pl', language: "Polish", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
