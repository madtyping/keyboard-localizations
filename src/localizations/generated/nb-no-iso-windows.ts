// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/nb-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './nb-no-iso-windows.json';

export const nbNoIsoWindows: KeyboardLayout = {
  id: 'nb-no-iso-windows', label: "Norwegian Bokmål · ISO (Windows)",
  languageCode: 'nb-no', language: "Norwegian Bokmål", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
