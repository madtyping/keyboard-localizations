// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/uk-t-k0-windows-extended.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './uk-ua-iso-windows.json';

export const ukUaIsoWindows: KeyboardLayout = {
  id: 'uk-ua-iso-windows', label: "Ukrainian (Enhanced) · ISO (Windows)",
  languageCode: 'uk-ua', language: "Ukrainian", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
