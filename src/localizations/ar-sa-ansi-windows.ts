import {bilingualAnsi} from './bilingualAnsi';
import type {KeyboardLayout, LogicalLayout} from '../types.js';
import data from './ar-sa-ansi-windows.json';

// Unicode CLDR Windows 10 Arabic (101) keymap, projected onto ANSI writing positions.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/ar-t-k0-windows.xml
// © Unicode, Inc. Distributed under LICENSE-UNICODE.txt.
export const arSaAnsiWindows: KeyboardLayout = {
  id: 'ar-sa-ansi-windows', label: 'Arabic (101) · ANSI (Windows)',
  languageCode: 'ar-sa', language: 'Arabic', os: 'windows',
  physical: bilingualAnsi(),
  logical: data.logical as LogicalLayout,
};
