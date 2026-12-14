// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/te-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './te-in-ansi-windows.json';

export const teInAnsiWindows: KeyboardLayout = {
  id: 'te-in-ansi-windows', label: "Telugu · ANSI (Windows)",
  languageCode: 'te-in', language: "Telugu", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
