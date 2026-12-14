// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/en-t-k0-windows-extended.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './nl-nl-ansi-windows.json';

export const nlNlAnsiWindows: KeyboardLayout = {
  id: 'nl-nl-ansi-windows', label: "Dutch (Netherlands) - US-International · ANSI (Windows)",
  languageCode: 'nl-nl', language: "Dutch", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
