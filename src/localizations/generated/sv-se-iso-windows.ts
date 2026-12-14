// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/sv-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './sv-se-iso-windows.json';

export const svSeIsoWindows: KeyboardLayout = {
  id: 'sv-se-iso-windows', label: "Swedish · ISO (Windows)",
  languageCode: 'sv-se', language: "Swedish", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
