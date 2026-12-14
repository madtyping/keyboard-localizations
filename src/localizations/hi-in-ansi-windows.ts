import {bilingualAnsi} from './bilingualAnsi';
import type {KeyboardLayout, LogicalLayout} from '../types.js';
import data from './hi-in-ansi-windows.json';

// Unicode CLDR Windows 10 Devanagari – INSCRIPT keymap, projected onto ANSI writing positions.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/hi-t-k0-windows.xml
// © Unicode, Inc. Distributed under LICENSE-UNICODE.txt.
export const hiInAnsiWindows: KeyboardLayout = {
  id: 'hi-in-ansi-windows', label: 'Devanagari – INSCRIPT · ANSI (Windows)',
  languageCode: 'hi-in', language: 'Hindi', os: 'windows',
  physical: bilingualAnsi(),
  logical: data.logical as LogicalLayout,
};
