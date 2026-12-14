// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/da-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './da-dk-iso-windows.json';

export const daDkIsoWindows: KeyboardLayout = {
  id: 'da-dk-iso-windows', label: "Danish · ISO (Windows)",
  languageCode: 'da-dk', language: "Danish", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
