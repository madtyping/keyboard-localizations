// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/hu-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './hu-hu-iso-windows.json';

export const huHuIsoWindows: KeyboardLayout = {
  id: 'hu-hu-iso-windows', label: "Hungarian · ISO (Windows)",
  languageCode: 'hu-hu', language: "Hungarian", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
