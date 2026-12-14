// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/tr-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './tr-tr-iso-windows.json';

export const trTrIsoWindows: KeyboardLayout = {
  id: 'tr-tr-iso-windows', label: "Turkish Q · ISO (Windows)",
  languageCode: 'tr-tr', language: "Turkish", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
