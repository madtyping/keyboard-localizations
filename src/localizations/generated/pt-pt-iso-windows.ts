// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/pt-PT-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './pt-pt-iso-windows.json';

export const ptPtIsoWindows: KeyboardLayout = {
  id: 'pt-pt-iso-windows', label: "Portuguese (Portugal) · ISO (Windows)",
  languageCode: 'pt-pt', language: "Portuguese (Portugal)", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
