// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/bg-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './bg-bg-iso-windows.json';

export const bgBgIsoWindows: KeyboardLayout = {
  id: 'bg-bg-iso-windows', label: "Bulgarian · ISO (Windows)",
  languageCode: 'bg-bg', language: "Bulgarian", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
