// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/el-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './el-gr-iso-windows.json';

export const elGrIsoWindows: KeyboardLayout = {
  id: 'el-gr-iso-windows', label: "Greek · ISO (Windows)",
  languageCode: 'el-gr', language: "Greek", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
