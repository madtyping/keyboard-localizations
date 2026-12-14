// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/ro-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './ro-ro-iso-windows.json';

export const roRoIsoWindows: KeyboardLayout = {
  id: 'ro-ro-iso-windows', label: "Romanian (Standard) · ISO (Windows)",
  languageCode: 'ro-ro', language: "Romanian", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
