// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/ru-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './ru-ru-ansi-windows.json';

export const ruRuAnsiWindows: KeyboardLayout = {
  id: 'ru-ru-ansi-windows', label: "Russian · ANSI (Windows)",
  languageCode: 'ru-ru', language: "Russian", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
